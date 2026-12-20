const Progress={
 key:"ts_progress",
 get(){try{return JSON.parse(localStorage.getItem(this.key))||{done:{},practice:{}}}catch(e){return{done:{},practice:{}}}},
 save(p){try{localStorage.setItem(this.key,JSON.stringify(p))}catch(e){}},
 markDone(i){const p=this.get();p.done[i]=true;this.save(p)},
 isDone(i){return !!this.get().done[i]},
 count(){return Object.keys(this.get().done).length},
 setPractice(k,v){const p=this.get();p.practice[k]=v;this.save(p)},
 getPractice(k){return this.get().practice[k]}
};
