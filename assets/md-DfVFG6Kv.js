import{_ as o}from"./slidev/CodeBlockWrapper.vue_vue_type_script_setup_true_lang-Bg5yN0Dv.js";import{o as r,b as c,w as e,g as s,d as u,m as d,aa as n,v as m,x as f,C as l}from"./modules/vue-CZL5Nq5W.js";import{I as k}from"./slidev/default-B5u3aBTe.js";import{u as g,f as _}from"./slidev/context-zdLQ8pyR.js";import"./modules/unplugin-icons-DFQ_D2YA.js";import"./index-B7fjZg8M.js";import"./modules/shiki-CkktAddD.js";const R={__name:"slides.md__slidev_73",setup(h){const{$clicksContext:t,$frontmatter:p}=g();return t.setup(),(C,a)=>{const i=o;return r(),c(k,m(f(l(_)(l(p),72))),{default:e(()=>[a[1]||(a[1]=s("h1",null,"Complete AgentCore Security Flow",-1)),u(i,d({},{ranges:[]}),{default:e(()=>[...a[0]||(a[0]=[s("pre",{class:"shiki shiki-themes vitesse-dark vitesse-light slidev-code",style:{"--shiki-dark":"#dbd7caee","--shiki-light":"#393a34","--shiki-dark-bg":"#121212","--shiki-light-bg":"#ffffff"}},[s("code",{class:"language-text"},[s("span",{class:"line"},[s("span",null,"Agent Request")]),n(`
`),s("span",{class:"line"},[s("span",null,"    ↓")]),n(`
`),s("span",{class:"line"},[s("span",null,"AgentCore Gateway")]),n(`
`),s("span",{class:"line"},[s("span",null,"    ↓")]),n(`
`),s("span",{class:"line"},[s("span",null,"Cedar Policy Evaluation")]),n(`
`),s("span",{class:"line"},[s("span",null,"    ├─ Check permissions")]),n(`
`),s("span",{class:"line"},[s("span",null,"    └─ [ALLOW/DENY]")]),n(`
`),s("span",{class:"line"},[s("span",null,"    ↓")]),n(`
`),s("span",{class:"line"},[s("span",null,"Request Interceptor (Lambda)")]),n(`
`),s("span",{class:"line"},[s("span",null,"    ├─ Validate parameters")]),n(`
`),s("span",{class:"line"},[s("span",null,"    ├─ Check authentication")]),n(`
`),s("span",{class:"line"},[s("span",null,"    └─ [ALLOW/DENY]")]),n(`
`),s("span",{class:"line"},[s("span",null,"    ↓")]),n(`
`),s("span",{class:"line"},[s("span",null,"Tool Execution")]),n(`
`),s("span",{class:"line"},[s("span",null,"    ↓")]),n(`
`),s("span",{class:"line"},[s("span",null,"Response Interceptor (Lambda)")]),n(`
`),s("span",{class:"line"},[s("span",null,"    ├─ Sanitize output")]),n(`
`),s("span",{class:"line"},[s("span",null,"    ├─ Redact PII/secrets")]),n(`
`),s("span",{class:"line"},[s("span",null,"    └─ Check size")]),n(`
`),s("span",{class:"line"},[s("span",null,"    ↓")]),n(`
`),s("span",{class:"line"},[s("span",null,"Agent Response")])])],-1)])]),_:1},16)]),_:1},16)}}};export{R as default};
