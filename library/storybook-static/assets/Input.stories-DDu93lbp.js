import{t as e}from"./jsx-runtime-DozQsvQU.js";import{t}from"./createFluentIcon-CaJ9GAhT.js";var n=t(`PersonRegular`,`1em`,[`M10 2a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM7 6a3 3 0 1 1 6 0 3 3 0 0 1-6 0Zm-2 5a2 2 0 0 0-2 2c0 1.7.83 2.97 2.13 3.8A9.14 9.14 0 0 0 10 18c1.85 0 3.58-.39 4.87-1.2A4.35 4.35 0 0 0 17 13a2 2 0 0 0-2-2H5Zm-1 2a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1c0 1.3-.62 2.28-1.67 2.95A8.16 8.16 0 0 1 10 17a8.16 8.16 0 0 1-4.33-1.05A3.36 3.36 0 0 1 4 13Z`]),r=t(`Warning12Regular`,`12`,[`M4.28 1.97a2 2 0 0 1 3.43 0l3 5A2 2 0 0 1 9 10H3A2 2 0 0 1 1.3 6.98l3-5Zm2.58.52a1 1 0 0 0-1.72 0l-3 5A1 1 0 0 0 3 9h6a1 1 0 0 0 .85-1.5l-3-5.01ZM6 6.75a.75.75 0 1 1 0 1.5.75.75 0 0 1 0-1.5ZM6 3.5c.28 0 .5.22.5.5v1.5a.5.5 0 0 1-1 0V4c0-.28.22-.5.5-.5Z`]),i=t(`Eye12Regular`,`12`,[`M1.97 6.66a.5.5 0 0 1-.94-.32c-.01.03 0 0 0 0a1.63 1.63 0 0 1 .06-.16l.18-.38A5.15 5.15 0 0 1 6 3a5.15 5.15 0 0 1 4.96 3.3l.02.1.02.1s.08.33-.34.47a.5.5 0 0 1-.63-.31l-.01-.02a2.25 2.25 0 0 0-.17-.38A4.15 4.15 0 0 0 6 4a4.15 4.15 0 0 0-4.02 2.64v.02ZM6 5a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM5 7a1 1 0 1 1 2 0 1 1 0 0 1-2 0Z`]),a={inputContainer:`_inputContainer_1kbax_9`,error:`_error_1kbax_30`,nativeInput:`_nativeInput_1kbax_37`,iconWrapper:`_iconWrapper_1kbax_54`,loader:`_loader_1kbax_62`,spin:`_spin_1kbax_1`},o=e(),s=({placeholder:e,type:t=`text`,value:s,varient:c,icon:l,isEditable:u=!1,onChange:d})=>{let f={email:(0,o.jsx)(n,{}),password:(0,o.jsx)(i,{}),error:(0,o.jsx)(r,{color:`red`}),loading:(0,o.jsx)(`span`,{className:a.loader})};return(0,o.jsxs)(`div`,{className:[a.inputContainer,c===`error`?a.error:``].filter(Boolean).join(` `),children:[l&&f[l]&&(0,o.jsx)(`span`,{className:a.iconWrapper,children:f[l]}),(0,o.jsx)(`input`,{className:a.nativeInput,placeholder:e,type:t,defaultValue:s,disabled:u,onChange:d})]})};try{Input.displayName=`Input`,Input.__docgenInfo={description:``,displayName:`Input`,props:{placeholder:{defaultValue:null,description:``,name:`placeholder`,required:!0,type:{name:`string`}},type:{defaultValue:{value:`text`},description:``,name:`type`,required:!1,type:{name:`"text" | "email" | "password"`}},value:{defaultValue:null,description:``,name:`value`,required:!0,type:{name:`string`}},varient:{defaultValue:null,description:``,name:`varient`,required:!0,type:{name:`"primary" | "error" | "secondary"`}},icon:{defaultValue:null,description:``,name:`icon`,required:!0,type:{name:`"email" | "error" | "loading"`}},isEditable:{defaultValue:{value:`false`},description:``,name:`isEditable`,required:!1,type:{name:`boolean`}},onChange:{defaultValue:null,description:``,name:`onChange`,required:!0,type:{name:`() => void`}}}}}catch{}var c={title:`Input Field`,component:s},l={args:{placeholder:`Enter your email address`,type:`email`,varient:`primary`,icon:`email`}},u={args:{placeholder:`Password Invalid`,type:`password`,varient:`error`,icon:`error`}},d={args:{placeholder:`Loading...`,type:`email`,varient:`primary`,icon:`loading`,isEditable:!0}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    placeholder: "Enter your email address",
    type: "email",
    varient: 'primary',
    icon: 'email'
  }
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    placeholder: "Password Invalid",
    type: "password",
    varient: 'error',
    icon: 'error'
  }
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    placeholder: "Loading...",
    type: "email",
    varient: 'primary',
    icon: 'loading',
    isEditable: true
  }
}`,...d.parameters?.docs?.source}}};var f=[`Default`,`Error`,`Loading`];export{l as Default,u as Error,d as Loading,f as __namedExportsOrder,c as default};