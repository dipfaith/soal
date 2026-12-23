(function(global){
  'use strict';
  var SUPERSCRIPTS={
    '⁰':'0','¹':'1','²':'2','³':'3','⁴':'4',
    '⁵':'5','⁶':'6','⁷':'7','⁸':'8','⁹':'9',
    '㎟':'mm2','㎠':'cm2','㎡':'m2','㎢':'km2',
    '㎤':'cm3','㎥':'m3'
  };
  function normalize(value){
    return String(value)
      .toLowerCase()
      .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹㎟㎠㎡㎢㎤㎥]/g,function(ch){return SUPERSCRIPTS[ch]||ch;})
      .replace(/([a-z])\s*\^\s*([0-9]+)/g,'$1$2')
      .replace(/[,\.]/g,'')
      .replace(/\s*\/\s*/g,'/')
      .replace(/([0-9])([a-z])/g,'$1 $2')
      .replace(/([a-z])([0-9])/g,'$1 $2')
      .replace(/\s+/g,' ')
      .trim();
  }
  function randomizeChoices(items){
    return items.map(function(item){
      var copy=Object.assign({},item);
      var sourceOptions=item.o||item.options;
      var type=item.type||(sourceOptions&&sourceOptions.length?'mc':'text');
      if(!sourceOptions||!sourceOptions.length||
          (type!=='mc'&&type!=='multiple-choice'&&
           type!=='mc-multi'&&type!=='multiple-answer'&&
           type!=='multi-select')){
        return copy;
      }
      var indexed=sourceOptions.map(function(text,index){return {text:text,index:index};});
      for(var i=indexed.length-1;i>0;i--){
        var j=Math.floor(Math.random()*(i+1));
        var swap=indexed[i];
        indexed[i]=indexed[j];
        indexed[j]=swap;
      }
      var remap={};
      var randomized=indexed.map(function(entry,index){
        remap[entry.index]=index;
        return entry.text;
      });
      if(item.o)copy.o=randomized;
      if(item.options)copy.options=randomized;
      var answer=item.a!==undefined?item.a:item.answer;
      if(type==='mc'||type==='multiple-choice'){
        var newAnswer=remap[answer];
        if(item.a!==undefined)copy.a=newAnswer;
        if(item.answer!==undefined)copy.answer=newAnswer;
      }else{
        var answers=Array.isArray(answer)?answer:[];
        var newAnswers=answers.map(function(value){return remap[value];}).sort(function(a,b){return a-b;});
        if(item.a!==undefined)copy.a=newAnswers;
        if(item.answer!==undefined)copy.answer=newAnswers;
      }
      return copy;
    });
  }
  function formatDuration(seconds){
    return String(Math.floor(seconds/60)).padStart(2,'0')+':'+String(seconds%60).padStart(2,'0');
  }
  var VISIT_HISTORY_KEY='soal_sd_smp_visit_history_v1';
  var pendingVisits={};
  function getOneMonthAgo(now){
    var cutoff=new Date(now.getTime()),day=cutoff.getDate(),lastDay;
    cutoff.setDate(1);
    cutoff.setMonth(cutoff.getMonth()-1);
    lastDay=new Date(cutoff.getFullYear(),cutoff.getMonth()+1,0).getDate();
    cutoff.setDate(Math.min(day,lastDay));
    return cutoff.getTime();
  }
  function readVisitHistory(){
    var raw,parsed,now=Date.now(),cutoff=getOneMonthAgo(new Date(now)),history=[],i,record,date;
    try{
      raw=global.localStorage.getItem(VISIT_HISTORY_KEY);
    }catch(e){
      return null;
    }
    if(!raw)return [];
    try{
      parsed=JSON.parse(raw);
      if(!Array.isArray(parsed))return [];
    }catch(e){
      return [];
    }
    for(i=0;i<parsed.length;i++){
      record=parsed[i];
      date=record&&Date.parse(record.visitedAt);
      if(record&&Number.isInteger(record.correct)&&Number.isInteger(record.total)&&
          record.correct>=0&&record.correct<=record.total&&record.total>0&&
          !isNaN(date)&&date>=cutoff&&date<=now){
        history.push(record);
      }
    }
    if(history.length!==parsed.length)writeVisitHistory(history);
    return history;
  }
  function writeVisitHistory(history){
    try{
      global.localStorage.setItem(VISIT_HISTORY_KEY,JSON.stringify(history));
      return true;
    }catch(e){
      return false;
    }
  }
  global.SOAL_VISIT_HISTORY={
    start:function(title,total){
      var id;
      id=Date.now().toString(36)+'-'+Math.random().toString(36).slice(2);
      pendingVisits[id]={title:title,total:total};
      return id;
    },
    complete:function(id,correct,total,duration){
      var history=readVisitHistory(),pending;
      if(!id||!history)return;
      pending=pendingVisits[id];
      if(!pending)return;
      delete pendingVisits[id];
      if(!Number.isInteger(correct)||!Number.isInteger(total)||correct<0||
          correct>total||total<=0)return;
      history.unshift({
        title:pending.title,
        visitedAt:new Date().toISOString(),
        correct:correct,
        total:total,
        duration:duration
      });
      writeVisitHistory(history);
    },
    getAll:readVisitHistory,
    clear:function(){
      try{
        global.localStorage.removeItem(VISIT_HISTORY_KEY);
        return true;
      }catch(e){
        return false;
      }
    }
  };
  global.SOAL_QUIZ={
    init:function(config){
      var sourceQuestions=config.questions;
      var questions=randomizeChoices(sourceQuestions);
      var form=document.getElementById(config.formId||'quiz');
      var container=document.getElementById(config.questionsId||'questions');
      var results=document.getElementById(config.resultsId||'results');
      var score=document.getElementById(config.scoreId||'score');
      var reviews=document.getElementById(config.reviewsId||'reviews');
      var notice=document.getElementById(config.noticeId||'notice');
      var timer=document.getElementById(config.timerId||'quiz-timer');
      var resultTime=document.getElementById(config.resultTimeId||'result-time');
      var reset=document.getElementById(config.resetId||'reset-quiz-btn');
      var submit=document.getElementById(config.submitId||'submit-button');
      var scoreNote=document.getElementById(config.scoreNoteId||'score-note');
      var startTime=Date.now(),interval,finalSeconds=null;
      var visitId=global.SOAL_VISIT_HISTORY
        ?global.SOAL_VISIT_HISTORY.start(document.title,questions.length)
        :null;
      function updateTimer(){
        timer.textContent=formatDuration(Math.floor((Date.now()-startTime)/1000));
      }
      function startTimer(){
        startTime=Date.now();
        finalSeconds=null;
        timer.textContent='00:00';
        interval=global.setInterval(updateTimer,250);
      }
      function stopTimer(){
        if(finalSeconds===null){
          global.clearInterval(interval);
          finalSeconds=Math.floor((Date.now()-startTime)/1000);
          timer.textContent=formatDuration(finalSeconds);
        }
        return finalSeconds;
      }
      startTimer();
      function renderQuestions(){
        container.innerHTML='';
        questions.forEach(function(item,i){
          var prompt=item.q||item.prompt;
          var options=item.o||item.options||[];
          var type=item.type||(options.length?'mc':'text');
          var field=document.createElement('fieldset');
          field.className='question card';
          var legend=document.createElement('legend');
          legend.innerHTML='<span class="question-number">'+(i+1)+'</span>'+
            (item.subject?'<span class="subject">'+item.subject+'</span>':'')+
            '<span class="question-text">'+prompt+'</span>';
          field.appendChild(legend);
          if(type==='mc'||type==='multiple-choice'){
            options.forEach(function(text,j){
              var label=document.createElement('label');
              label.className='option';
              label.innerHTML='<input type="radio" name="q'+i+'" value="'+j+'" required aria-label="Pilihan '+String.fromCharCode(65+j)+'"> <span><strong>'+String.fromCharCode(65+j)+'.</strong> '+text+'</span>';
              field.appendChild(label);
            });
          }else if(type==='mc-multi'||type==='multiple-answer'||type==='multi-select'){
            options.forEach(function(text,j){
              var label=document.createElement('label');
              label.className='option';
              label.innerHTML='<input type="checkbox" name="q'+i+'" value="'+j+'" aria-label="Pilihan '+String.fromCharCode(65+j)+'"> <span><strong>'+String.fromCharCode(65+j)+'.</strong> '+text+'</span>';
              field.appendChild(label);
            });
          }else{
            var input=document.createElement('input');
            input.className='answer-input';
            input.type='text';
            input.name='q'+i;
            input.required=true;
            input.autocomplete='off';
            input.setAttribute('aria-label','Jawaban soal '+(i+1));
            field.appendChild(input);
          }
          container.appendChild(field);
        });
      }
      renderQuestions();
      form.addEventListener('submit',function(event){
        event.preventDefault();
        var missing=[];
        questions.forEach(function(item,i){
          var type=item.type||((item.o||item.options||[]).length?'mc':'text');
          var unanswered=(type==='mc'||type==='multiple-choice')
            ?!document.querySelector('input[name="q'+i+'"]:checked')
            :(type==='mc-multi'||type==='multiple-answer'||type==='multi-select')
              ?!document.querySelector('input[name="q'+i+'"]:checked')
              :!String(document.querySelector('[name="q'+i+'"]')?.value||'').trim();
          if(unanswered)missing.push(i+1);
        });
        if(missing.length){
          notice.textContent='Belum dijawab: soal '+missing.join(', ')+'.';
          var first=document.querySelector('[name="q'+(missing[0]-1)+'"]');
          if(first)first.focus();
          return;
        }
        notice.textContent='';
        var elapsedSeconds=stopTimer();
        var elapsed=formatDuration(elapsedSeconds);
        if(resultTime)resultTime.textContent=elapsed;
        var correct=0,html='';
        questions.forEach(function(item,i){
          var type=item.type||((item.o||item.options||[]).length?'mc':'text');
          var options=item.o||item.options||[];
          var answer=item.a!==undefined?item.a:item.answer;
          var explanation=item.e||item.explanation||'';
          var check=item.p||item.check||'Periksa kembali jawaban menggunakan konsep yang dipelajari pada soal.';
          var ok=false,userText='';
          if(type==='mc'||type==='multiple-choice'){
            var selected=document.querySelector('input[name="q'+i+'"]:checked');
            var user=Number(selected.value);
            ok=user===answer;
            userText=String.fromCharCode(65+user)+'. '+options[user];
          }else if(type==='mc-multi'||type==='multiple-answer'||type==='multi-select'){
            var selectedOptions=Array.from(document.querySelectorAll('input[name="q'+i+'"]:checked')).map(function(input){
              return Number(input.value);
            }).sort(function(a,b){return a-b;});
            var expectedAnswers=(Array.isArray(answer)?answer:[]).map(Number).sort(function(a,b){return a-b;});
            ok=selectedOptions.length===expectedAnswers.length&&selectedOptions.every(function(value,index){
              return value===expectedAnswers[index];
            });
            userText=selectedOptions.map(function(value){return String.fromCharCode(65+value)+'. '+options[value];}).join('; ');
          }else{
            var input=document.querySelector('[name="q'+i+'"]');
            userText=input.value.trim();
            var accepted=(item.a&&Array.isArray(item.a)?item.a:(item.answer!==undefined&&Array.isArray(item.answer)?item.answer:[answer])).map(normalize);
            ok=accepted.includes(normalize(userText));
          }
          if(ok)correct++;
          var expected;
          if(type==='mc'||type==='multiple-choice'){
            expected=String.fromCharCode(65+answer)+'. '+options[answer];
          }else if(type==='mc-multi'||type==='multiple-answer'||type==='multi-select'){
            expected=(Array.isArray(answer)?answer:[]).map(function(value){
              return String.fromCharCode(65+value)+'. '+options[value];
            }).join('; ');
          }else{
            expected=String(answer);
          }
          html+='<details class="review '+(ok?'correct':'incorrect')+'" '+(ok?'':'open')+'><summary>'+ (i+1)+'. '+(ok?'Benar':'Salah')+(item.subject?' · '+item.subject:'')+'</summary><div class="review-body"><p><strong>Jawabanmu:</strong> '+userText+'</p><p><strong>Jawaban yang tepat:</strong> '+expected+'</p><p>'+explanation+'</p><p><strong>Cara memeriksa:</strong> '+check+'</p></div></details>';
        });
        score.textContent=correct+' / '+questions.length+' benar ('+Math.round(correct/questions.length*100)+'%)';
        if(global.SOAL_VISIT_HISTORY){
          global.SOAL_VISIT_HISTORY.complete(visitId,correct,questions.length,elapsedSeconds);
        }
        if(scoreNote){
          scoreNote.textContent='Nilai: '+Math.round(correct/questions.length*100)+'%. Buka pembahasan untuk melihat cara memeriksa jawaban.';
        }
        reviews.innerHTML=html;
        results.hidden=false;
        if(reset)reset.hidden=false;
        if(submit){
          submit.disabled=true;
          submit.textContent='Jawaban Sudah Diperiksa';
        }
        results.scrollIntoView({behavior:'smooth',block:'start'});
      });
      if(reset){
        reset.addEventListener('click',function(){
          form.reset();
          questions=randomizeChoices(sourceQuestions);
          renderQuestions();
          notice.textContent='';
          results.hidden=true;
          reviews.innerHTML='';
          if(resultTime)resultTime.textContent='00:00';
          if(reset)reset.hidden=true;
          if(submit){
            submit.disabled=false;
            submit.textContent='Periksa Jawaban';
          }
          global.clearInterval(interval);
          startTimer();
          global.scrollTo({top:0,behavior:'smooth'});
        });
      }
    }
  };
})(window);
