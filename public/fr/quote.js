document.getElementById('quote').addEventListener('submit',function(event){
  event.preventDefault();
  const body = encodeURIComponent(['Demande de soumission — DOOKAN INC', ...Array.from(new FormData(this), ([key,value]) => key + ' : ' + value)].join('\n'));
  if(event.submitter?.value === 'wa') window.open('https://wa.me/14374274025?text='+body,'_blank','noopener,noreferrer');
  else location.href='mailto:riaz@dookan.ca?subject=Demande%20de%20soumission&body='+body;
});