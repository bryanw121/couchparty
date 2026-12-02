export function servingPrompt(g,playerId){
 const server=g.players.find(p=>p.id===g.serverId),waiting=g.phase==='serve',canServe=waiting&&!!server&&server.id===playerId&&!server.bot;
 return {waiting,canServe,server,button:waiting?(canServe?'SERVE':'WAIT'):'HIT',
  hint:waiting?(canServe?'YOUR SERVE · Tap SERVE when ready':(server?.name||'Opponent')+' to serve'):`${g.score.join(' : ')} · FIRST TO ${g.target}`,
  call:waiting?(server?.bot?(server.name+' is preparing to serve'):(server?.name||'Player')+' to serve · '+(playerId?'Tap SERVE or press J':'Waiting for their phone')):g.call};
}
