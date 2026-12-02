// Client authentication uses Supabase Auth; authorization remains server-side.
let clientAuthMode='login', clientRecovery=false, clientGeneration=0;
const clientForm=$('clientLogin');
function clientMessage(msg){$('clientMessage').textContent=msg;}
function clientShowPassword(show){for(const n of ['password','confirmPassword'])clientForm.elements[n].type=show?'text':'password';}
function clientMode(mode){
 if(clientRecovery && mode!=='newPassword')return;
 clientAuthMode=mode; const register=mode==='register', recover=mode==='recover', change=mode==='newPassword';
 $('clientTitle').textContent=register?'Criar minha conta':recover?'Recuperar senha':change?'Definir nova senha':'Entrar na minha conta';
 $('clientSubmit').textContent=register?'Cadastrar':recover?'Enviar link de recuperação':change?'Salvar nova senha':'Entrar';
 for(const [name,wrap,visible] of [['fullName','clientNameWrap',register],['password','clientPasswordWrap',!recover],['confirmPassword','clientConfirmWrap',register||change]]){const el=clientForm.elements[name];$(wrap).hidden=!visible;el.disabled=!visible;el.required=visible;el.value='';}
 const email=clientForm.elements.email;email.parentElement.hidden=change;email.disabled=change;email.required=!change;
 clientForm.elements.password.autocomplete=register||change?'new-password':'current-password';
 clientForm.elements.password.minLength=register||change?12:1;
 $('clientShowWrap').hidden=recover;clientMessage('');
}
function clientClear(){clientGeneration++;clearInterval(chatTimer);$('clientAccount').hidden=true;$('clientAccess').hidden=false;for(const id of ['v9Orders','clientRows','clientChat'])$(id).replaceChildren();$('clientIdentity').textContent='';$('clientWelcome').textContent='';}
async function clientRefresh(){
 clientClear();const generation=clientGeneration;
 if(!cloud)return clientMessage('Supabase indisponível.');if(clientRecovery)return;
 try{const {data,error}=await cloud.auth.getUser();if(generation!==clientGeneration)return;const u=data?.user;if(error||!u)return;
 if(u.email?.toLowerCase()===ADMIN_EMAIL.toLowerCase())return clientMessage('Use a central administrativa ou saia da sessão administrativa antes de entrar como cliente.');
 if(!u.email_confirmed_at)return clientMessage('Confirme seu e-mail antes de acessar.');
 $('clientAccess').hidden=true;$('clientAccount').hidden=false;$('clientWelcome').textContent='Olá, '+(u.user_metadata?.full_name||'cliente')+'!';$('clientIdentity').textContent=u.email;
 await Promise.allSettled([v9client().catch(e=>{$('v9Orders').textContent=e.message;}),clientLoad()]);if(generation===clientGeneration&&!$('portal').hidden)chatPanel($('clientChat'),false);
 }catch(e){clientMessage(e.message);}
}
function clientChangePassword(){clientClear();clientMode('newPassword');}
clientForm.onsubmit=async e=>{e.preventDefault();if(!cloud)return clientMessage('Supabase indisponível.');const b=$('clientSubmit');b.disabled=true;const mode=clientAuthMode;const email=clientForm.elements.email.value.trim().toLowerCase(),password=clientForm.elements.password.value;const redirectTo=location.origin+location.pathname;
 try{if(mode!=='newPassword'&&email===ADMIN_EMAIL.toLowerCase())throw Error('Utilize a central administrativa.');
 if(mode==='register'||mode==='newPassword'){if(password.length<12||password!==clientForm.elements.confirmPassword.value)throw Error('Use pelo menos 12 caracteres e confirme a mesma senha.');}
 if(mode==='register'){const {data,error}=await cloud.auth.signUp({email,password,options:{data:{full_name:clientForm.elements.fullName.value.trim()},emailRedirectTo:redirectTo}});if(error)throw error;if(data.session){await clientRefresh();}else{clientMode('login');clientMessage('Confira seu e-mail para confirmar o cadastro. Se já possui conta, use Tenho conta.');}}
 else if(mode==='recover'){const {error}=await cloud.auth.resetPasswordForEmail(email,{redirectTo});if(error)throw error;clientMessage('Se a conta existir, você receberá um link por e-mail.');}
 else if(mode==='newPassword'){const {error}=await cloud.auth.updateUser({password});if(error)throw error;clientRecovery=false;await cloud.auth.signOut();clientMode('login');clientMessage('Senha alterada. Entre novamente.');}
 else{const {error}=await cloud.auth.signInWithPassword({email,password});if(error)throw error;await clientRefresh();}
 }catch(err){clientMessage(err.message==='Invalid login credentials'?'E-mail ou senha inválidos.':err.message);}finally{clientForm.elements.password.value='';clientForm.elements.confirmPassword.value='';b.disabled=false;}};
clientMode('login');
if(cloud)cloud.auth.onAuthStateChange((event,session)=>{setTimeout(()=>{if(event==='PASSWORD_RECOVERY'){if(session?.user?.email?.toLowerCase()===ADMIN_EMAIL.toLowerCase()){const p=prompt('Nova senha administrativa (mínimo 12 caracteres)');if(p&&p.length>=12)cloud.auth.updateUser({password:p}).then(({error})=>alert(error?error.message:'Senha atualizada.'));return;}clientRecovery=true;portal();clientMode('newPassword');}else if(event==='SIGNED_OUT'){clientClear();clientRecovery=false;clientMode('login');}else if(event==='SIGNED_IN'&&!$('portal').hidden&&!clientRecovery&&clientAuthMode==='login'){/* login handler or portal refresh owns rendering */}},0);});
