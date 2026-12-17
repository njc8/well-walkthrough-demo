import{a as e,o as t,r as n,t as r}from"./units-D5R03jxl.js";var i=9e3*r,a=9e4*r,o=4e5*r;function s(s,c){if(s<=0)return{x:1e6,width:0,reach:0,taper:1};let l=n((s-.22)/.78),u=s<.4?e(150,9e3,t(0,.4,s))*r:e(9e3*r,a,((s-.4)/.6)**2);return{x:c,width:e(14,320,t(0,.26,s))*r+i*l**2.1+o*l**14,reach:u,taper:Math.max(120*r,u*.5)}}var c=(e,t)=>e.x+e.width*n((e.reach-Math.abs(t))/e.taper),l=(e,t,n)=>t>e.x&&t<c(e,n);function u(e,t){e.uCutX.value=t.x,e.uGap.value.set(t.width,t.reach,t.taper)}var d=`
uniform float uCutX; uniform vec3 uGap;
float eastEdge(float z) { return uCutX + uGap.x * clamp((uGap.y - abs(z)) / uGap.z, 0., 1.); }
bool opened(vec3 p) { return p.x > uCutX && p.x < eastEdge(p.z); }
`;export{u as a,s as i,c as n,l as r,d as t};