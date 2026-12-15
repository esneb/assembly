(() => {
  const find = s => document.querySelector(s)
  const code = new URLSearchParams(location.search).get('model')?.toUpperCase()
  const item = catalog.find(p=>p.code===code) || catalog[0]
  const title = [item.code,item.title,item.level].join(' ').trim()
  document.title = title+' | PT ROBOTICS'
  find('#stage').dataset.model = item.model
  window.product=item; find('#family').textContent=item.competition||item.category; find('#mainTitle').textContent=item.shortTitle||item.title
  find('h1 em').textContent=item.level
  find('#sku').textContent=item.code
  find('#features').textContent=item.highlights
  find('#fulltitle').textContent=title
  find('#cat').textContent=item.category
  find('#overview').textContent=item.summary
  function add(parent,tag,value){
    const child=document.createElement(tag)
    child.textContent=value
    parent.append(child)
    return child
  }
  for(const [k,v] of item.specs){
    add(find('dl'),'dt',k)
    add(find('dl'),'dd',v)
  }
  let count=0
  for(const [group,parts] of item.groups){
    add(find('details'),'h3',group)
    const list=add(find('details'),'ul','')
    for(const [name,qty] of parts){
      const li=add(list,'li','')
      add(li,'span',name)
      add(li,'b',qty)
      count++
    }
  }
  find('summary').textContent='อุปกรณ์ในชุด '+count+' รายการ'
  const list=find('#models')
  for(const group of new Set(catalog.map(p=>p.category))){
    add(list,'h3',group)
    for(const p of catalog.filter(p=>p.category===group)){
      const link=add(list,'a','')
      link.href='?model='+encodeURIComponent(p.code)
      if(p===item) link.setAttribute('aria-current','page')
      const img=add(link,'img','')
      img.alt=''
      img.src=p.cover
      const info=add(link,'div','')
      add(info,'strong',p.code)
      add(info,'span',p.title+' '+p.level)
    }
  }
  for(const button of document.querySelectorAll('[data-panel]')){
    const panel=find('#'+button.dataset.panel)
    button.onclick=()=>{panel.showModal();panel.scrollTop=0}
    panel.querySelector('button').onclick=()=>panel.close()
    panel.onclick=e=>{if(e.target===panel&&e.target.getBoundingClientRect().left>e.clientX)panel.close()}
  }
})()
