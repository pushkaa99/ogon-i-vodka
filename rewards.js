/* Collection & achievements: no purchases, no changes to physics or level data. */
(function(root){
  'use strict';
  const tiers = [
    {id:'levels',name:'Ещё по одной',icon:'🏆',values:[5,10,20,30,40,50],unit:'уровней'},
    {id:'stars',name:'Перфекционист',icon:'★',values:[15,30,60,90,120,150],unit:'звёзд'},
    {id:'time',name:'Долгий путь',icon:'⌚',values:[600,1800,3600],unit:'минут'},
    {id:'levers',name:'Рычажный магнат',icon:'⚙',values:[100],unit:'рычагов'}
  ];
  const skins = {
    f:[
      ['original','Оригинал',null,0,[]],
      ['ember','Багровый','stars',6,['#3d101b','#731632','#ae2049','#ffa76c','#f56836','#ffcd8b','#e44942']],
      ['gold','Золотой','stars',30,['#50340b','#916012','#cf9b26','#fff0ad','#e8b93c','#ffe08c','#d88d1d']],
      ['neon','Неоновый','levels',10,['#34123a','#772351','#ca2971','#ffebab','#f79b35','#ffb76a','#f95ea7']],
      ['phoenix','Феникс','time',3600,['#442039','#9a3260','#e75246','#fff1ad','#ffc242','#ffe9a8','#f1833e']],
      ['volcano','Вулкан','levers',100,['#21191a','#453032','#723124','#ffd38b','#e9461e','#ff8a45','#b43c28']]
    ],
    v:[
      ['original','Оригинал',null,0,[]],
      ['mint','Мятный','stars',9,['#2d5651','#20443e','#102e2a','#bbf5d6','#77b6a0','#d3ffed','#aee7ce']],
      ['silver','Серебряный','stars',30,['#4a4b67','#30334d','#20233b','#eff1ff','#909bb9','#f6f7ff','#cfd6ed']],
      ['sapphire','Сапфир','levels',10,['#294777','#1b3058','#14223e','#b9e6ff','#679bda','#e5f4ff','#9ccaff']],
      ['aurora','Полярное сияние','time',3600,['#394d78','#2b355d','#1b2548','#d6faff','#89c9e7','#f0f8ff','#b4f4e3']],
      ['crystal','Кристалл','levers',100,['#426e85','#294b72','#163358','#d6ffff','#8ed8eb','#ffffff','#b8efff']]
    ]
  };
  const palette = {f:['#5a1505','#8f1d06','#c2300a','#ffd166','#f59f00','#ffb347','#e8590c'],v:['#4a5650','#2b3530','#1b2420','#eef3ef','#56665f','#ffffff','#dfe8e3']};
  function num(v){return Number.isFinite(v)&&v>=0?v:0}
  function normalize(p){
    const x=p.collection;
    p.collection={seconds:num(x?.seconds),levers:Math.floor(num(x?.levers)),selected:{f:typeof x?.selected?.f==='string'?x.selected.f:'original',v:typeof x?.selected?.v==='string'?x.selected.v:'original'}};
    return p.collection;
  }
  function metrics(p,n){
    const done=Object.entries(p.done||{}).filter(([k,v])=>/^\d+$/.test(k)&&+k<n&&v&&Number.isFinite(v.rating)&&v.rating>0);
    return {levels:done.length,stars:done.reduce((sum,[,v])=>sum+Math.min(3,Math.floor(v.rating)),0),time:num(p.collection?.seconds),levers:num(p.collection?.levers)};
  }
  function unlocked(s,m){return !s[2]||m[s[2]]>=s[3]}
  function active(p,kind,n){const m=metrics(p,n);return skins[kind].find(s=>s[0]===p.collection?.selected?.[kind]&&unlocked(s,m))||skins[kind][0]}
  function select(p,kind,id,n){const s=skins[kind]?.find(s=>s[0]===id);if(!s||!unlocked(s,metrics(p,n)))return false;p.collection.selected[kind]=id;return true}
  function reset(p){p.collection={seconds:0,levers:0,selected:{f:'original',v:'original'}}}
  function recolor(svg,kind,s){if(!s[2])return svg;const colors=palette[kind];return svg.replace(/#[0-9a-f]{6}/gi,m=>{const i=colors.indexOf(m.toLowerCase());return i===-1?m:s[4][i]})}
  function earned(p,n){const m=metrics(p,n);return [...tiers.flatMap(t=>t.values.filter(v=>m[t.id]>=v).map(v=>({id:t.id+v,name:t.name+' '+(t.id==='time'?v/60:v)}))),...Object.entries(skins).flatMap(([k,ss])=>ss.filter(s=>s[2]&&unlocked(s,m)).map(s=>({id:k+s[0],name:s[1]})))]}
  root.FireCollection={tiers,skins,normalize,metrics,unlocked,active,select,reset,recolor,earned};
})(typeof module!=='undefined'?module.exports:window);
