import {test} from "node:test";
import assert from "node:assert/strict";
import {runInNewContext} from "node:vm";
import {readFileSync} from "node:fs";
import {journeyScript} from "../lib/analytics-journey.ts";

const host = "utattemita.united-studio.com";
const tag = readFileSync("components/site-analytics.tsx","utf8").split("\x60")[1];
for (const [stage,href,allow] of [
  ["production","https://"+host,true],
  ["production","https://"+host+"/?token=synthetic",false],
  ["production","https://"+host+"/?usi_analytics_test=1",false],
  ["production","https://preview.invalid",false],
  ["production","http://"+host,false],
  ...["preview","validation","local",undefined].map(s=>[s,"https://"+host,false]),
]) test(String(stage)+" "+href,()=>{
  class Element {closest(){return this} getAttribute(){return "hero"} href="https://reserve.united-studio.com/"}
  const clicks=[],scripts=[];
  const window={location:new URL(href)};
  const document={cookie:"",addEventListener:(_,cb)=>clicks.push(cb),createElement:()=>({}),head:{appendChild:e=>scripts.push(e)}};
  const context={window,document,Element,URL,URLSearchParams};
  for(let i=0;i<2;i++){
    runInNewContext(journeyScript(host,"utattemita",stage==="production"),context);
    runInNewContext(tag,context);
    clicks.forEach(fn=>fn({target:new Element()}));
  }
  assert.equal(scripts.length,Number(allow));
  const events=window.dataLayer??[];
  assert.equal(events.filter(e=>e[0]==="config"&&e[1]==="G-PPENCNYR54").length,Number(allow));
  assert.equal(events.filter(e=>e[1]==="booking_link_click").length,Number(allow));
});
