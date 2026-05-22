import{s as e}from"./iframe-GncYxKC6.js";import{t}from"./react-0Ixr-6vy.js";import{t as n}from"./jsx-runtime-DozQsvQU.js";import{expect as r,fn as i,userEvent as a,within as o}from"./dist-DnOHSHgH.js";import{t as s}from"./createFluentIcon-CaJ9GAhT.js";var c=s(`HeartRegular`,`1em`,[`m10.5 16.8 6.24-6.3a4.4 4.4 0 0 0-.02-6.19 4.3 4.3 0 0 0-6.13-.01l-.6.6-.6-.61a4.3 4.3 0 0 0-6.13-.02 4.4 4.4 0 0 0 .02 6.2l6.27 6.33c.26.27.69.27.95 0ZM11.3 5a3.3 3.3 0 0 1 4.71.02 3.4 3.4 0 0 1 .02 4.78l-6 6.06-6.04-6.1a3.4 3.4 0 0 1-.02-4.78 3.3 3.3 0 0 1 4.7.01l.97.97c.2.2.51.2.7 0L11.3 5Z`]),l=s(`CheckmarkRegular`,`1em`,[`M3.37 10.17a.5.5 0 0 0-.74.66l4 4.5c.19.22.52.23.72.02l10.5-10.5a.5.5 0 0 0-.7-.7L7.02 14.27l-3.65-4.1Z`]),u=e(t(),1),d={baseButton:`_baseButton_1g8qu_1`,success:`_success_1g8qu_1`,secondary:`_secondary_1g8qu_1`,primary:`_primary_1g8qu_1`,loading:`_loading_1g8qu_46`,loader:`_loader_1g8qu_82`,loaderAnimation:`_loaderAnimation_1g8qu_1`,icon:`_icon_1g8qu_98`},f=n(),p=({label:e,varient:t,icon:n,onClick:r})=>{let[i,a]=(0,u.useState)(e),[o,s]=(0,u.useState)(t),p=[d.baseButton,d[o]].filter(Boolean).join(` `),m={loading:(0,f.jsx)(`span`,{className:d.loader}),success:(0,f.jsx)(l,{fontSize:18,className:d.icon}),heart:(0,f.jsx)(c,{fontSize:16})};return(0,f.jsxs)(`button`,{type:`button`,onClick:e=>{o===`loading`||o===`success`||(o===`primary`&&(a(`Order Confirmed`),s(`success`)),r&&r())},disabled:o===`loading`||o===`success`,className:p,"aria-label":i,children:[o===`loading`?m.loading:o===`success`?m.success:n&&m[n]||null,i]})};try{p.displayName=`Button`,p.__docgenInfo={description:``,displayName:`Button`,props:{label:{defaultValue:null,description:``,name:`label`,required:!0,type:{name:`string`}},varient:{defaultValue:null,description:``,name:`varient`,required:!0,type:{name:`"primary" | "secondary" | "loading" | "success"`}},icon:{defaultValue:null,description:``,name:`icon`,required:!1,type:{name:`"loading" | "success" | "heart" | undefined`}},onClick:{defaultValue:null,description:``,name:`onClick`,required:!1,type:{name:`(() => void) | undefined`}}}}}catch{}var m={title:`Button`,component:p,argTypes:{onClick:{action:"clicked`"}},args:{onClick:i()},tags:[`autodocs`]},h={args:{label:`Buy it Now`,varient:`primary`}},g={args:{label:`Buy it Now`,varient:`primary`},play:async({canvasElement:e,args:t,step:n})=>{let i=o(e).getByRole(`button`);await a.click(i),await r(t.onClick).toHaveBeenCalled(),await r(i).toHaveTextContent(`Order Confirmed`),await n(`Check button pointer events`,async()=>{await r(window.getComputedStyle(i).pointerEvents).toBe(`none`)})}},_={args:{label:`Add to Cart`,varient:`secondary`}},v={args:{label:`Add to Watchlist`,varient:`secondary`,icon:`heart`}},y={args:{label:`Loading...`,varient:`secondary`,icon:`loading`},play:async({canvasElement:e,args:t})=>{let n=o(e).getByRole(`button`);await r(n).toBeDisabled(),await r(n).toHaveClass(/loading/)}},b={args:{label:`Success`,varient:`primary`,icon:`success`}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Buy it Now",
    varient: "primary"
  }
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Buy it Now",
    varient: "primary"
  },
  play: async ({
    canvasElement,
    args,
    step
  }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole('button');
    await userEvent.click(button);
    await expect(args.onClick).toHaveBeenCalled();
    await expect(button).toHaveTextContent("Order Confirmed");
    await step('Check button pointer events', async () => {
      const styles = window.getComputedStyle(button);
      await expect(styles.pointerEvents).toBe('none');
    });
  }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Add to Cart",
    varient: "secondary"
  }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Add to Watchlist",
    varient: "secondary",
    icon: 'heart'
  }
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Loading...",
    varient: "secondary",
    icon: 'loading'
  },
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole('button');
    await expect(button).toBeDisabled();
    await expect(button).toHaveClass(/loading/);
    // await expect(button).toHaveTextContent("Loading");
  }
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Success",
    varient: "primary",
    icon: 'success'
  }
}`,...b.parameters?.docs?.source}}};var x=[`BuyNow`,`BuyNowAutoClickTest`,`Secondary`,`WithIcon`,`Loading`,`Success`];export{h as BuyNow,g as BuyNowAutoClickTest,y as Loading,_ as Secondary,b as Success,v as WithIcon,x as __namedExportsOrder,m as default};