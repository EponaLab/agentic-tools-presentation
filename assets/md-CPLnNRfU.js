import{_ as r}from"./slidev/CodeBlockWrapper.vue_vue_type_script_setup_true_lang-Bg5yN0Dv.js";import{o as p,b as m,w as n,g as s,d as c,m as u,aa as a,v as d,x as f,C as l}from"./modules/vue-CZL5Nq5W.js";import{I as _}from"./slidev/default-B5u3aBTe.js";import{u as k,f as g}from"./slidev/context-zdLQ8pyR.js";import"./modules/unplugin-icons-DFQ_D2YA.js";import"./index-B7fjZg8M.js";import"./modules/shiki-CkktAddD.js";const N={__name:"slides.md__slidev_24",setup(h){const{$clicksContext:t,$frontmatter:i}=k();return t.setup(),(x,e)=>{const o=r;return p(),m(_,d(f(l(g)(l(i),23))),{default:n(()=>[e[1]||(e[1]=s("h1",null,"Sequential Execution (Bad)",-1)),c(o,u({},{ranges:[]}),{default:n(()=>[...e[0]||(e[0]=[s("pre",{class:"shiki shiki-themes vitesse-dark vitesse-light slidev-code",style:{"--shiki-dark":"#dbd7caee","--shiki-light":"#393a34","--shiki-dark-bg":"#121212","--shiki-light-bg":"#ffffff"}},[s("code",{class:"language-text"},[s("span",{class:"line"},[s("span",null,"1. Call weather_tool()     ⏱️  800ms")]),a(`
`),s("span",{class:"line"},[s("span",null,"2. Wait...")]),a(`
`),s("span",{class:"line"},[s("span",null,"3. Call calendar_tool()    ⏱️  600ms")]),a(`
`),s("span",{class:"line"},[s("span",null,"4. Wait...")]),a(`
`),s("span",{class:"line"},[s("span",null,"5. Call email_unread()     ⏱️ 1200ms")]),a(`
`),s("span",{class:"line"},[s("span",null,"6. Wait...")]),a(`
`),s("span",{class:"line"},[s("span",null,"7. Compose briefing")]),a(`
`),s("span",{class:"line"},[s("span")]),a(`
`),s("span",{class:"line"},[s("span",null,"Total: 2600ms + inference time")])])],-1)])]),_:1},16),e[2]||(e[2]=s("p",null,[s("strong",null,"Each tool call blocks the next one")],-1))]),_:1},16)}}};export{N as default};
