/* WonderNest: live voting for story questions. Uses the same Supabase project as WonderNest. */
window.WN_VOTE = {
  url: "https://zmncqutjtgwxlvrdgwiq.supabase.co",
  key: "sb_publishable_blNQT3mGUzNadaRARkRpew_dq-tmD4J",
  rpc(name, args){
    return fetch(this.url + "/rest/v1/rpc/" + name, {method:"POST",
      headers:{"apikey":this.key,"Content-Type":"application/json"}, body:JSON.stringify(args)})
      .then(r => r.ok ? r.json().catch(() => null) : Promise.reject(r.status));
  }
};
