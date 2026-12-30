(() => {
  const section=document.querySelector('#customer-references');
  if(!section)return;
  const button=section.querySelector('.eed-reference-control');
  if(!button)return;
  const preference=window.matchMedia('(prefers-reduced-motion: reduce)');
  let playing=!preference.matches;
  const render=()=>{
    section.dataset.motion=playing?'playing':'paused';
    const label=playing?button.dataset.pause:button.dataset.play;
    button.setAttribute('aria-label',label);
    button.title=label;
    button.querySelector('span').textContent=playing?'Ⅱ':'▶';
    button.hidden=false;
  };
  button.addEventListener('click',()=>{playing=!playing;render();});
  const onChange=event=>{playing=!event.matches;render();};
  if(preference.addEventListener)preference.addEventListener('change',onChange);
  else if(preference.addListener)preference.addListener(onChange);
  render();
})();
