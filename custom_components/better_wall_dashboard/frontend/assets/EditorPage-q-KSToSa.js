import{A as e,B as t,C as n,D as r,E as i,F as a,G as o,H as s,I as c,J as l,K as u,L as d,M as ee,N as te,O as f,P as p,R as m,S as ne,T as h,U as g,V as _,W as v,X as re,Y as ie,_ as y,a as ae,b as oe,c as se,d as b,f as ce,g as le,h as x,i as ue,j as S,k as de,l as fe,m as pe,n as C,o as me,p as he,q as w,r as ge,s as T,t as E,u as _e,v as ve,w as ye,x as D,y as be,z as xe}from"./boot-D0MVYIk5.js";var O=re(ie(),1),k=re(l(),1),Se=u.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  min-height: 40px;
  padding: 0 18px;
  border-radius: 999px;
  font: inherit;
  font-weight: 500;
  cursor: pointer;
  ${({$appearance:e,$danger:t})=>{let n=t?`var(--error-color, #db4437)`:`var(--primary-color, #03a9f4)`;return e===`accent`?o`
        background: ${n};
        color: var(--text-primary-color, #fff);
      `:e===`filled`?o`
        background: color-mix(in srgb, ${n} 16%, transparent);
        color: ${n};
      `:o`
      background: transparent;
      color: ${n};
    `}}

  &:hover:enabled {
    filter: brightness(1.1);
  }

  &:disabled {
    opacity: 0.4;
    cursor: default;
  }

  ha-icon,
  span[class] {
    --mdc-icon-size: 18px;
  }
`,Ce=()=>()=>{},A=({children:e,onClick:t,icon:n,appearance:r=`plain`,danger:i=!1,disabled:a,title:o})=>{let s=(0,O.useSyncExternalStore)(Ce,()=>!!customElements.get(`ha-button`)),c=(0,k.jsxs)(k.Fragment,{children:[n&&(0,k.jsx)(`span`,{slot:`start`,style:{display:`inline-flex`},children:(0,k.jsx)(p,{icon:n,size:`18px`})}),e]});return s?(0,O.createElement)(`ha-button`,{appearance:r,variant:i?`danger`:`brand`,disabled:a||void 0,"data-tip":o,onClick:t},c):(0,k.jsx)(Se,{type:`button`,$appearance:r,$danger:i,disabled:a,"data-tip":o,onClick:t,children:c})},j=[{part:`clock`,icon:`mdi:clock-outline`,label:`clock`},{part:`status`,icon:`mdi:wifi-star`,label:`nav_status`},{part:`climate`,icon:`mdi:home-thermometer-outline`,label:`room_climate`},{part:`persons`,icon:`mdi:account-multiple-outline`,label:`persons`},{part:`openings`,icon:`mdi:window-open-variant`,label:`openings`},{part:`batteries`,icon:`mdi:battery-high`,label:`batteries`},{part:`travel`,icon:`mdi:car-clock`,label:`travel_time`},{part:`quick`,icon:`mdi:gesture-tap-button`,label:`quick_actions`},{part:`calendar`,icon:`mdi:calendar-month-outline`,label:`calendar`},{part:`weather`,icon:`mdi:weather-partly-cloudy`,label:`weather`},{part:`notifications`,icon:`mdi:bell-outline`,label:`notifications`},{part:`system`,icon:`mdi:chart-box-outline`,label:`system_stats`}];function we(e,t){switch(e.kind){case`page`:return e.page<t.pages.length?e:{kind:`pages`};case`section`:{let n=t.pages[e.page];return n?e.section<n.sections.length?e:{kind:`page`,page:e.page}:{kind:`pages`}}case`button`:return e.button<t.buttons.length?e:{kind:`buttons`};default:return e}}function Te(e){switch(e.kind){case`sidebar`:return[`sidebar`];case`page`:return[`pages`];case`section`:return[`pages`,`page-${e.page}`];case`button`:return[`buttons`];default:return[]}}function Ee(e,t){return JSON.stringify(e)===JSON.stringify(t)}function De(e,t){switch(e.kind){case`general`:return[{label:t.label(`tab_general`)}];case`sidebar`:{let n=j.find(t=>t.part===e.part);return[{label:t.label(`tab_sidebar`)},{label:t.label(n?.label??e.part)}]}case`pages`:return[{label:t.label(`tab_pages`)}];case`page`:return[{label:t.label(`tab_pages`),view:{kind:`pages`}},{label:t.page(e.page)}];case`section`:return[{label:t.label(`tab_pages`),view:{kind:`pages`}},{label:t.page(e.page),view:{kind:`page`,page:e.page}},{label:t.section(e.page,e.section)}];case`buttons`:return[{label:t.label(`tab_buttons`)}];case`button`:return[{label:t.label(`tab_buttons`),view:{kind:`buttons`}},{label:t.button(e.button)}];case`users`:return[{label:t.label(`tab_users`)}];case`json`:return[{label:t.label(`tab_json`)}]}}var Oe=u.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  overflow: hidden;
  background: var(--primary-background-color, #111111);
  color: var(--primary-text-color, #e1e1e1);
  font-family: var(--ha-font-family-body, Roboto, Noto, sans-serif);
  font-size: 14px;
  line-height: 1.4;
`,ke=u.header`
  flex: 0 0 auto;
  z-index: 5;
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 56px;
  padding: 6px 12px;
  box-sizing: border-box;
  background: var(--app-header-background-color, var(--primary-color, #101e24));
  color: var(--app-header-text-color, #fff);
  border-bottom: 1px solid var(--divider-color, rgba(225, 225, 225, 0.12));

  .titles {
    display: flex;
    align-items: baseline;
    gap: 6px 14px;
    flex-wrap: wrap;
    min-width: 0;
  }

  .app-title {
    font-size: 20px;
    white-space: nowrap;
  }

  nav {
    display: flex;
    align-items: baseline;
    gap: 6px;
    flex-wrap: wrap;
    font-size: 14px;
    opacity: 0.85;
    min-width: 0;
  }

  nav button {
    padding: 0;
    border: none;
    background: none;
    color: inherit;
    font: inherit;
    cursor: pointer;
    white-space: nowrap;
  }

  nav button:hover {
    text-decoration: underline;
  }

  nav span {
    white-space: nowrap;
  }

  .spacer {
    flex: 1;
  }

  /* The way to Home Assistant's own sidebar, which it hides when narrow;
     and our menu's drawer, which slides in when there is no room for it. */
  .only-narrow,
  .only-drawer {
    display: none;
  }

  &[data-narrow='true'] .only-narrow {
    display: inline-flex;
  }

  @media (max-width: 800px) {
    .only-drawer {
      display: inline-flex;
    }

    nav {
      display: none;
    }
  }

  @media (min-width: 1280px) {
    .only-no-preview {
      display: none;
    }
  }
`,M=u.button`
  width: 40px;
  height: 40px;
  flex: 0 0 auto;
  border: none;
  border-radius: 50%;
  background: transparent;
  color: inherit;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  --mdc-icon-size: 24px;
  font-size: 24px;

  &:hover:enabled,
  &[aria-pressed='true'] {
    background: rgba(255, 255, 255, 0.12);
  }

  &:disabled {
    opacity: 0.35;
    cursor: default;
  }
`,Ae=u.div`
  position: relative;
  flex: 0 0 auto;

  .menu {
    position: absolute;
    right: 0;
    top: 44px;
    z-index: 6;
    min-width: 240px;
    padding: 6px 0;
    border-radius: 10px;
    background: var(--card-background-color, #1c1c1c);
    color: var(--primary-text-color, #e1e1e1);
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.3);
  }

  .menu button {
    display: flex;
    width: 100%;
    gap: 12px;
    align-items: center;
    padding: 12px 16px;
    border: none;
    background: transparent;
    color: inherit;
    font: inherit;
    text-align: left;
    cursor: pointer;
    --mdc-icon-size: 20px;
  }

  .menu button:hover:enabled {
    background: var(--secondary-background-color, #282828);
  }

  .menu button:disabled {
    opacity: 0.4;
    cursor: default;
  }

  .menu button.danger {
    color: var(--error-color, #db4437);
  }

  .menu hr {
    margin: 6px 0;
    border: none;
    border-top: 1px solid var(--divider-color, rgba(225, 225, 225, 0.12));
  }
`,je=u.div`
  --gutter: 16px;
  flex: 1 1 auto;
  min-height: 0;
  position: relative;
  display: grid;
  grid-template-columns: 260px minmax(0, 1fr) minmax(360px, 42%);
  gap: 16px;
  padding: var(--gutter);
  overflow: hidden;

  /* No room for three: the preview is a button in the header instead, which
     swaps it for the screen. */
  @media (max-width: 1279px) {
    grid-template-columns: 260px minmax(0, 1fr);
  }

  @media (max-width: 800px) {
    --gutter: 12px;
    grid-template-columns: minmax(0, 1fr);
  }
`,Me=u.div`
  background: var(--card-background-color, #1c1c1c);
  border-radius: var(--ha-card-border-radius, 12px);
  box-shadow: var(--ha-card-box-shadow, none);
  border: 1px solid var(--ha-card-border-color, var(--divider-color, rgba(225, 225, 225, 0.12)));
  box-sizing: border-box;
  min-width: 0;
  min-height: 0;
`,Ne=u(Me)`
  overflow: auto;
  padding: 12px 10px;

  ul {
    list-style: none;
    margin: 0;
    padding: 0;
  }

  ul.sub {
    margin: 2px 0 6px 16px;
    padding-left: 8px;
    border-left: 2px solid var(--divider-color, rgba(225, 225, 225, 0.12));
  }

  .heading {
    margin: 14px 12px 6px;
    font-size: 12px;
    font-weight: 500;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--secondary-text-color, #9b9b9b);
  }

  .heading:first-child {
    margin-top: 4px;
  }

  li > button {
    position: relative;
    display: flex;
    align-items: center;
    gap: 10px;
    width: 100%;
    min-height: 40px;
    padding: 8px 10px;
    border: none;
    border-radius: 8px;
    background: transparent;
    color: var(--sidebar-text-color, var(--primary-text-color, #e1e1e1));
    font: inherit;
    text-align: left;
    cursor: pointer;
    --mdc-icon-size: 20px;
  }

  ul.sub li > button {
    min-height: 34px;
    padding: 6px 10px;
  }

  li > button:hover {
    background: var(--secondary-background-color, #282828);
  }

  li > button .icon {
    color: var(--sidebar-icon-color, var(--secondary-text-color, #9b9b9b));
    font-size: 20px;
  }

  li > button[aria-current='page'] {
    color: var(--sidebar-selected-text-color, var(--primary-color, #03a9f4));
    font-weight: 500;
  }

  li > button[aria-current='page']::before {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: 8px;
    pointer-events: none;
    background-color: var(--sidebar-selected-icon-color, var(--primary-color, #03a9f4));
    opacity: var(--dark-divider-opacity, 0.12);
  }

  li > button[aria-current='page'] .icon {
    color: var(--sidebar-selected-icon-color, var(--primary-color, #03a9f4));
  }

  .grow {
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  /* The chevron that folds a branch, turning as it opens. */
  .twist {
    display: inline-flex;
    opacity: 0.6;
    transition:
      transform 0.2s ease,
      opacity 0.15s ease;
  }

  .twist:hover {
    opacity: 1;
  }

  .twist[data-open='true'] {
    transform: rotate(90deg);
  }

  li.add > button {
    color: var(--primary-color, #03a9f4);
  }

  li.add > button .icon {
    color: inherit;
  }

  @media (max-width: 800px) {
    position: fixed;
    top: 0;
    bottom: 0;
    left: 0;
    z-index: 7;
    width: min(320px, 85vw);
    border-radius: 0;
    transform: translateX(${({$open:e})=>e?`0`:`-101%`});
    transition: transform 0.2s ease;
    box-shadow: 2px 0 12px rgba(0, 0, 0, 0.35);
  }
`,Pe=u.div`
  display: none;

  @media (max-width: 800px) {
    display: block;
    position: fixed;
    inset: 0;
    z-index: 6;
    background: rgba(0, 0, 0, 0.45);
    opacity: ${({$open:e})=>+!!e};
    pointer-events: ${({$open:e})=>e?`auto`:`none`};
    transition: opacity 0.2s ease;
  }
`,Fe=u(Me)`
  display: flex;
  flex-direction: column;
  overflow: hidden;

  /* Swapped for the preview where there is no room for both. */
  @media (max-width: 1279px) {
    display: ${({$hidden:e})=>e?`none`:`flex`};
  }

  .screen-body {
    flex: 1 1 auto;
    min-height: 0;
    overflow: auto;
    overflow-wrap: anywhere;
    padding: 20px 24px;
    display: flex;
    flex-direction: column;
    gap: 20px;
  }

  .screen-body > * {
    flex: 0 0 auto;
  }

  .screen-body h2 {
    margin: 0;
    font-size: 20px;
    font-weight: 400;
  }

  .screen-body .lead {
    margin: -12px 0 0;
    color: var(--secondary-text-color, #9b9b9b);
  }

  .screen-foot {
    flex: 0 0 auto;
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    padding: 12px 24px;
    border-top: 1px solid var(--divider-color, rgba(225, 225, 225, 0.12));
  }

  .screen-foot .status {
    color: var(--secondary-text-color, #9b9b9b);
  }

  .screen-foot .end {
    display: flex;
    gap: 8px;
    margin-left: auto;
  }

  ha-selector,
  .ha-field {
    display: block;
    width: 100%;
  }

  @media (max-width: 500px) {
    .screen-body {
      padding: 14px 16px;
    }

    .screen-foot {
      padding: 10px 16px;
    }
  }
`,N=u.section`
  display: flex;
  flex-direction: column;
  gap: 16px;

  > h3 {
    margin: 4px 0 -4px;
    font-size: 16px;
    font-weight: 500;
  }

  > p {
    margin: -8px 0 0;
    color: var(--secondary-text-color, #9b9b9b);
  }
`,Ie=u.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  border: 1px solid var(--divider-color, rgba(225, 225, 225, 0.12));
  border-radius: 12px;
  overflow: hidden;

  > li {
    display: flex;
    align-items: center;
    gap: 12px;
    min-height: 52px;
    padding: 6px 8px 6px 16px;
    box-sizing: border-box;
  }

  > li + li {
    border-top: 1px solid var(--divider-color, rgba(225, 225, 225, 0.12));
  }

  > li > .open {
    display: flex;
    align-items: center;
    gap: 12px;
    flex: 1;
    min-width: 0;
    padding: 6px 0;
    border: none;
    background: none;
    color: inherit;
    font: inherit;
    text-align: left;
    cursor: pointer;
    --mdc-icon-size: 22px;
  }

  > li > .open .icon {
    color: var(--secondary-text-color, #9b9b9b);
    font-size: 22px;
  }

  > li > .open .text {
    display: flex;
    flex-direction: column;
    min-width: 0;
  }

  > li > .open .secondary {
    color: var(--secondary-text-color, #9b9b9b);
    font-size: 13px;
  }

  > li > .open::after {
    content: '';
    flex: 0 0 auto;
    width: 8px;
    height: 8px;
    margin: 0 8px 0 auto;
    border-right: 2px solid currentColor;
    border-bottom: 2px solid currentColor;
    transform: rotate(-45deg);
    opacity: 0.4;
  }

  > li:hover {
    background: var(--secondary-background-color, #282828);
  }

  .list-controls {
    display: flex;
    gap: 2px;
    flex: 0 0 auto;
  }
`,Le=u.details`
  border: 1px solid var(--divider-color, rgba(225, 225, 225, 0.12));
  border-radius: 12px;
  overflow: hidden;

  > summary {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px 16px;
    cursor: pointer;
    list-style: none;
    font-weight: 500;
    --mdc-icon-size: 22px;
  }

  > summary::-webkit-details-marker {
    display: none;
  }

  > summary .icon {
    color: var(--secondary-text-color, #9b9b9b);
    font-size: 22px;
  }

  > summary .text {
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
  }

  > summary .secondary {
    color: var(--secondary-text-color, #9b9b9b);
    font-size: 13px;
    font-weight: 400;
  }

  > summary::after {
    content: '';
    flex: 0 0 auto;
    width: 9px;
    height: 9px;
    margin-right: 4px;
    border-right: 2px solid currentColor;
    border-bottom: 2px solid currentColor;
    transform: rotate(45deg) translate(-2px, -2px);
    transition: transform 0.15s;
  }

  &[open] > summary::after {
    transform: rotate(225deg) translate(-3px, -3px);
  }

  &[open] > summary {
    border-bottom: 1px solid var(--divider-color, rgba(225, 225, 225, 0.12));
  }

  > .fold-body {
    display: flex;
    flex-direction: column;
    gap: 16px;
    padding: 16px 20px 20px;
  }
`,Re=u.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  padding: 32px 16px;
  text-align: center;
  color: var(--secondary-text-color, #9b9b9b);
  --mdc-icon-size: 48px;
  font-size: 48px;

  span {
    font-size: 14px;
    max-width: 36ch;
  }
`,ze=u(Me)`
  display: grid;
  grid-template-rows: auto minmax(0, 1fr);
  overflow: hidden;

  .preview-bar {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 8px 12px 8px 20px;
    border-bottom: 1px solid var(--divider-color, rgba(225, 225, 225, 0.12));
  }

  .preview-bar h2 {
    flex: 1;
    margin: 0;
    font-size: 16px;
    font-weight: 500;
  }

  .preview-bar .ha-field {
    width: 220px;
  }

  .stage {
    min-height: 0;
    background: radial-gradient(80% 80% at 50% 40%, #1a2129, #0c0f12);
  }

  @media (max-width: 1279px) {
    display: ${({$shown:e})=>e?`grid`:`none`};
  }
`,Be=u.dialog`
  width: min(440px, calc(100vw - 32px));
  padding: 24px;
  border: none;
  border-radius: var(--ha-dialog-border-radius, 24px);
  background: var(--card-background-color, #1c1c1c);
  color: var(--primary-text-color, #e1e1e1);
  font-family: var(--ha-font-family-body, Roboto, Noto, sans-serif);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.4);

  &::backdrop {
    background: rgba(0, 0, 0, 0.45);
  }

  &:focus {
    outline: none;
  }

  > * {
    margin: 0 0 14px;
  }

  > :last-child {
    margin-bottom: 0;
  }

  h2 {
    margin: 0;
    font-size: 22px;
    font-weight: 400;
  }

  .muted {
    color: var(--secondary-text-color, #9b9b9b);
  }

  .actions {
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 24px;
  }
`,Ve=({dashboards:e,draft:t,view:n,expanded:r,open:i,onToggle:a,onOpen:o,onSwitch:s,onNewDashboard:c})=>{let l=v(),u=(e,t,r)=>(0,k.jsx)(`li`,{children:(0,k.jsxs)(`button`,{type:`button`,"aria-current":Ee(n,e)?`page`:void 0,onClick:()=>o(e),children:[(0,k.jsx)(p,{className:`icon`,icon:r}),(0,k.jsx)(`span`,{className:`grow`,children:t})]})},JSON.stringify(e)),d=(e,t,i,s,c)=>{let l=r.has(e);return(0,k.jsxs)(`li`,{children:[(0,k.jsxs)(`button`,{type:`button`,"aria-expanded":l,"aria-current":Ee(n,t)?`page`:void 0,onClick:()=>o(t,e),children:[(0,k.jsx)(p,{className:`icon`,icon:s}),(0,k.jsx)(`span`,{className:`grow`,children:i}),(0,k.jsx)(`span`,{className:`twist`,"data-open":l,role:`button`,"aria-label":i,onClick:t=>{t.stopPropagation(),a(e)},children:(0,k.jsx)(p,{icon:`mdi:chevron-right`})})]}),l&&(0,k.jsx)(`ul`,{className:`sub`,children:c})]},e)},ee=(0,k.jsxs)(k.Fragment,{children:[u({kind:`general`},l(`tab_general`),`mdi:cog-outline`),d(`sidebar`,{kind:`sidebar`,part:j[0].part},l(`tab_sidebar`),`mdi:dock-left`,j.map(e=>u({kind:`sidebar`,part:e.part},l(e.label),e.icon))),d(`pages`,{kind:`pages`},l(`tab_pages`),`mdi:book-open-page-variant-outline`,t.pages.map((e,t)=>e.sections.length?d(`page-${t}`,{kind:`page`,page:t},l(`page_n`,{n:t+1}),`mdi:file-outline`,e.sections.map((e,n)=>u({kind:`section`,page:t,section:n},e.name||l(`section_n`,{n:n+1}),e.icon||`mdi:view-grid-outline`))):u({kind:`page`,page:t},l(`page_n`,{n:t+1}),`mdi:file-outline`))),d(`buttons`,{kind:`buttons`},l(`tab_buttons`),`mdi:gesture-tap-button`,t.buttons.map((e,t)=>u({kind:`button`,button:t},e.name||l(`button_n`,{n:t+1}),e.icon||`mdi:gesture-tap`)))]});return(0,k.jsxs)(Ne,{$open:i,as:`nav`,"aria-label":l(`editor_title`),children:[(0,k.jsx)(`div`,{className:`heading`,children:l(`nav_dashboards`)}),(0,k.jsxs)(`ul`,{children:[e.map(e=>e.id===t.id?(0,k.jsxs)(`li`,{children:[(0,k.jsxs)(`button`,{type:`button`,"aria-expanded":!0,onClick:()=>o({kind:`general`}),children:[(0,k.jsx)(p,{className:`icon`,icon:`mdi:tablet-dashboard`}),(0,k.jsx)(`span`,{className:`grow`,children:(0,k.jsx)(`strong`,{children:t.name})})]}),(0,k.jsx)(`ul`,{className:`sub`,children:ee})]},e.id):(0,k.jsx)(`li`,{children:(0,k.jsxs)(`button`,{type:`button`,onClick:()=>s(e.id),children:[(0,k.jsx)(p,{className:`icon`,icon:`mdi:tablet-dashboard`}),(0,k.jsx)(`span`,{className:`grow`,children:e.name})]})},e.id)),(0,k.jsx)(`li`,{className:`add`,children:(0,k.jsxs)(`button`,{type:`button`,onClick:c,children:[(0,k.jsx)(p,{className:`icon`,icon:`mdi:plus`}),(0,k.jsx)(`span`,{className:`grow`,children:l(`new_dashboard`)})]})})]}),(0,k.jsx)(`div`,{className:`heading`,children:l(`nav_house`)}),(0,k.jsx)(`ul`,{children:u({kind:`users`},l(`tab_users`),`mdi:account-multiple-outline`)})]})},He=u.div`
  position: relative;
  width: 100%;
  height: 100%;
  min-height: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
`,Ue=u.div`
  position: absolute;
  left: 50%;
  top: 50%;
  border-radius: 22px;
  overflow: hidden;
  box-shadow:
    0 0 0 10px #05080b,
    0 0 0 12px rgba(120, 200, 255, 0.25),
    0 30px 80px rgba(0, 0, 0, 0.6);
  transform-origin: center center;
  will-change: transform;
`,We=(0,O.memo)(({dashboard:e,device:t,portrait:n,page:r})=>{let i=v(),o=(0,O.useRef)(null),s=(0,O.useRef)(null),[c,l]=(0,O.useState)(null),u=n?t.height:t.width,d=n?t.width:t.height,ee=c?Math.min((c.width-40)/u,(c.height-40)/d):.5,f=Math.max(.1,Math.min(1,Math.floor(ee*1e3)/1e3));(0,O.useLayoutEffect)(()=>{let e=o.current;if(!e)return;let t=()=>l({width:e.clientWidth,height:e.clientHeight});t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[]);let p=(0,O.useRef)(null);(0,O.useLayoutEffect)(()=>{let e=s.current,t=p.current;if(p.current={width:u,height:d,scale:f,portrait:n},!e||!t||!c)return;let r=`translate(-50%, -50%) scale(${f})`;if(t.portrait!==n){let i=Math.min(t.scale,f)*.92;e.animate([{transform:`translate(-50%, -50%) scale(${t.scale}) rotate(${n?90:-90}deg)`},{transform:`translate(-50%, -50%) scale(${i}) rotate(${n?45:-45}deg)`,offset:.5},{transform:r}],{duration:750,easing:`cubic-bezier(0.45, 0, 0.25, 1)`})}else(t.width!==u||t.height!==d)&&e.animate([{width:`${t.width}px`,height:`${t.height}px`,transform:`translate(-50%, -50%) scale(${t.scale})`},{width:`${u}px`,height:`${d}px`,transform:r}],{duration:450,easing:`cubic-bezier(0.3, 0, 0.2, 1)`})},[u,d,f,n,c]);let m=(0,O.useMemo)(()=>({dashboard:e,dashboards:[],kiosk:!1,is_admin:!0,pin_required:!1}),[e]);return(0,k.jsx)(He,{ref:o,"aria-label":i(`preview`),children:(0,k.jsx)(Ue,{ref:s,style:{width:u,height:d,transform:`translate(-50%, -50%) scale(${f})`},children:(0,k.jsx)(a,{view:m,focusPage:r,children:(0,k.jsx)(te.Provider,{value:!0,children:(0,k.jsx)(ge,{})})})})})}),P=u.label`
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;

  > span.label {
    font-weight: 500;
  }

  small {
    display: block;
    color: var(--secondary-text-color);
    font-size: 13px;
  }

  input:not([type='checkbox']):not([type='range']),
  select,
  textarea {
    width: 100%;
    min-width: 0;
    box-sizing: border-box;
    padding: 9px 10px;
    border-radius: 8px;
    border: 1px solid var(--divider-color, #3d3d3d);
    background: var(--card-background-color, #1c1c1c);
    color: inherit;
    font: inherit;
  }

  input:focus,
  select:focus,
  textarea:focus {
    outline: 2px solid var(--primary-color, #03a9f4);
    outline-offset: -1px;
  }

  input[type='range'] {
    accent-color: var(--primary-color, #03a9f4);
  }

  .with-icon {
    display: flex;
    gap: 8px;
    align-items: center;
  }
`,Ge=u.label`
  display: flex;
  align-items: flex-start;
  gap: 12px;
  cursor: pointer;

  input {
    width: 18px;
    height: 18px;
    margin-top: 2px;
    accent-color: var(--primary-color, #03a9f4);
  }

  small {
    display: block;
    color: var(--secondary-text-color);
    font-size: 13px;
  }
`,F=u.div`
  display: grid;
  grid-template-columns: ${({$columns:e})=>e??`repeat(auto-fit, minmax(220px, 1fr))`};
  gap: 16px;
  align-items: start;
`,I=u.button`
  width: 36px;
  height: 36px;
  flex: 0 0 auto;
  border: none;
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: transparent;
  color: var(--secondary-text-color);
  cursor: pointer;
  --mdc-icon-size: 20px;
  font-size: 20px;

  &:hover:enabled {
    background: ${({$danger:e})=>e?`var(--error-color, #db4437)`:`var(--secondary-background-color)`};
    color: ${({$danger:e})=>e?`#fff`:`var(--primary-text-color)`};
  }

  &:disabled {
    opacity: 0.3;
    cursor: default;
  }

  &.add {
    color: var(--primary-color, #03a9f4);
  }
`;function L(e,t,n){if(n<0||n>=e.length)return e;let r=[...e],[i]=r.splice(t,1);return r.splice(n,0,i),r}function R(){let e=new Uint8Array(6);return crypto.getRandomValues(e),Array.from(e,e=>e.toString(16).padStart(2,`0`)).join(``)}var z=e=>JSON.parse(JSON.stringify(e)),B=(e,t,n)=>e.map((e,r)=>r===t?n:e),V=({selector:e,value:t,onChange:n,label:r,helper:i,required:a=!1})=>{let o=(0,O.useRef)(null),s=(0,O.useRef)(null),c=(0,O.useRef)(n),l=(0,O.useRef)([]);(0,O.useEffect)(()=>{c.current=n}),(0,O.useEffect)(()=>{let e=document.createElement(`ha-selector`);e.hass=E();let t=t=>{t.stopPropagation();let n=t.detail.value;e.value=n,l.current.push(JSON.stringify(n??null)),c.current(n)};e.addEventListener(`value-changed`,t),o.current?.append(e),s.current=e;let n=C(t=>{e.hass=t});return()=>{n(),e.removeEventListener(`value-changed`,t),e.remove(),s.current=null}},[]);let u=JSON.stringify(e);return(0,O.useEffect)(()=>{let e=s.current;e&&(e.selector=JSON.parse(u),e.label=r,e.helper=i,e.required=a)},[u,r,i,a]),(0,O.useEffect)(()=>{let e=s.current;if(!e)return;let n=JSON.stringify(t??null),r=l.current.indexOf(n);if(r>=0){l.current.splice(0,r+1);return}l.current=[],e.value!==t&&(e.value=t)},[t]),(0,k.jsx)(`div`,{ref:o,className:`ha-field`})},Ke=[`ha-selector`],qe={text:{text:{}},select:{select:{options:[`a`,`b`],mode:`dropdown`}},entity:{entity:{}},boolean:{boolean:{}},icon:{icon:{}},number:{number:{mode:`box`}}},Je=[{tag:`hui-button-card`,config:{type:`button`}},{tag:`hui-entities-card`,config:{type:`entities`,entities:[]}},{tag:`hui-tile-card`,config:{type:`tile`,entity:``}}],Ye=null,Xe=!1;function Ze(){return Xe&&Ke.every(e=>customElements.get(e))}var Qe=6e4,$e=e=>new Promise(t=>window.setTimeout(()=>t(!1),e)),et=(e,t)=>customElements.get(e)?Promise.resolve(!0):Promise.race([customElements.whenDefined(e).then(()=>!0),$e(t)]);async function tt(e){let t=Object.entries(qe).map(([,t])=>Object.assign(document.createElement(`ha-selector`),{selector:t,hass:e,hidden:!0}));t.forEach(e=>document.body.append(e));try{return(await Promise.all(Object.keys(qe).map(e=>et(`ha-selector-${e}`,Qe)))).every(Boolean)}finally{t.forEach(e=>e.remove())}}async function nt(e,t,n){e.hidden=!0,e.hass=n;try{e.setConfig?.(t)}catch{}document.body.append(e);try{await et(`ha-selector`,15e3)}finally{e.remove()}}function rt(e=null){return Ze()?Promise.resolve(!0):(Ye??=(async()=>{let t=window.loadCardHelpers,n=null,r=[];for(let e of Je){if(customElements.get(`ha-selector`))break;try{let i=customElements.get(e.tag);!i?.getConfigElement&&t&&(n??=await t(),i=(await n.createCardElement(e.config)).constructor);let a=await i?.getConfigElement?.();a instanceof HTMLElement&&r.push({element:a,config:e.config})}catch{}}for(let{element:t,config:n}of r){if(customElements.get(`ha-selector`))break;await nt(t,n,e)}return Xe=!!customElements.get(`ha-selector`)&&await tt(e),Ze()})(),Ye)}function H(){let[e,t]=(0,O.useState)(Ze),n=(0,O.useSyncExternalStore)(C,()=>E()!==null);return(0,O.useEffect)(()=>{if(e||!n)return;let r=!0;return rt(E()).then(e=>r&&e&&t(!0)),()=>{r=!1}},[e,n]),e&&n}var U=({label:e,hint:t,value:n,onChange:r,placeholder:i,type:a=`text`})=>H()?(0,k.jsx)(V,{selector:{text:a===`text`?{}:{type:a}},value:n,label:e,helper:t,onChange:e=>r(typeof e==`string`?e:``)}):(0,k.jsxs)(P,{children:[(0,k.jsx)(`span`,{className:`label`,children:e}),(0,k.jsx)(`input`,{type:a,value:n,placeholder:i,onChange:e=>r(e.target.value)}),t&&(0,k.jsx)(`small`,{children:t})]}),it=({label:e,hint:t,value:n,onChange:r,suggestions:i=[]})=>{let a=H(),o=e=>[...new Set(e.filter(e=>typeof e==`string`).map(e=>e.trim()).filter(Boolean))];if(a){let a=[...new Set([...n,...i])];return(0,k.jsxs)(P,{as:`div`,children:[(0,k.jsx)(`span`,{className:`label`,children:e}),t&&(0,k.jsx)(`small`,{children:t}),(0,k.jsx)(V,{selector:{select:{multiple:!0,custom_value:!0,mode:`dropdown`,sort:!1,options:a}},value:n,label:e,onChange:e=>r(Array.isArray(e)?o(e):[])})]})}return(0,k.jsxs)(P,{children:[(0,k.jsx)(`span`,{className:`label`,children:e}),(0,k.jsx)(`input`,{type:`text`,value:n.join(`, `),onChange:e=>r(o(e.target.value.split(`,`)))}),t&&(0,k.jsx)(`small`,{children:t})]})},W=({label:e,hint:t,value:n,onChange:r,min:i,max:a,step:o=1,unit:s})=>{let c=H(),l=e=>{let t=Number(e);e!==``&&e!==null&&Number.isFinite(t)&&r(t)};return c?(0,k.jsx)(V,{selector:{number:{min:i,max:a,step:o,mode:`box`,unit_of_measurement:s}},value:n,label:e,helper:t,onChange:l}):(0,k.jsxs)(P,{children:[(0,k.jsx)(`span`,{className:`label`,children:e}),(0,k.jsx)(`input`,{type:`number`,value:n,min:i,max:a,step:o,onChange:e=>l(e.target.value)}),t&&(0,k.jsx)(`small`,{children:t})]})},at=({label:e,hint:t,value:n,onChange:r,min:i,max:a,step:o,unit:s,scale:c=1})=>{let l=H(),u=Math.round(n*c*1e3)/1e3,d=e=>{let t=Number(e);Number.isFinite(t)&&r(t/c)};return l?(0,k.jsx)(V,{selector:{number:{min:i,max:a,step:o,mode:`slider`,unit_of_measurement:s}},value:u,label:e,helper:t,onChange:d}):(0,k.jsxs)(P,{children:[(0,k.jsxs)(`span`,{className:`label`,children:[e,`: `,u,s?` ${s}`:``]}),(0,k.jsx)(`input`,{type:`range`,value:u,min:i,max:a,step:o,onChange:e=>d(e.target.value)}),t&&(0,k.jsx)(`small`,{children:t})]})},G=({label:e,hint:t,value:n,onChange:r})=>H()?(0,k.jsx)(V,{selector:{boolean:{}},value:n,label:e,helper:t,onChange:e=>r(!!e)}):(0,k.jsxs)(Ge,{children:[(0,k.jsx)(`input`,{type:`checkbox`,checked:n,onChange:e=>r(e.target.checked)}),(0,k.jsxs)(`span`,{children:[e,t&&(0,k.jsx)(`small`,{children:t})]})]}),ot=e=>Array.isArray(e)&&e.length===3&&e.every(e=>typeof e==`number`)?`#${e.map(e=>Math.round(Math.min(255,Math.max(0,e))).toString(16).padStart(2,`0`)).join(``)}`:null,st=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)||0),ct=({label:e,hint:t,value:n,onChange:r})=>H()?(0,k.jsx)(V,{selector:{color_rgb:{}},value:st(n),label:e,helper:t,onChange:e=>{let t=ot(e);t&&r(t)}}):(0,k.jsxs)(P,{children:[(0,k.jsx)(`span`,{className:`label`,children:e}),(0,k.jsx)(`input`,{type:`color`,value:n,onChange:e=>r(e.target.value)}),t&&(0,k.jsx)(`small`,{children:t})]}),lt=({label:e,hint:t,value:n,onChange:r})=>H()?(0,k.jsx)(V,{selector:{time:{}},value:n||void 0,label:e,helper:t,onChange:e=>r(typeof e==`string`?e.slice(0,5):``)}):(0,k.jsxs)(P,{children:[(0,k.jsx)(`span`,{className:`label`,children:e}),(0,k.jsx)(`input`,{type:`time`,value:n,onChange:e=>r(e.target.value)}),t&&(0,k.jsx)(`small`,{children:t})]}),K=({label:e,hint:t,value:n,onChange:r,options:i})=>H()?(0,k.jsx)(V,{selector:{select:{options:i,mode:`dropdown`}},value:n,label:e,helper:t,required:!0,onChange:e=>typeof e==`string`&&r(e)}):(0,k.jsxs)(P,{children:[(0,k.jsx)(`span`,{className:`label`,children:e}),(0,k.jsx)(`select`,{value:n,onChange:e=>r(e.target.value),children:i.map(e=>(0,k.jsx)(`option`,{value:e.value,children:e.label},e.value))}),t&&(0,k.jsx)(`small`,{children:t})]}),q=({label:e,hint:t,value:n,onChange:r})=>H()?(0,k.jsx)(V,{selector:{icon:{}},value:n,label:e,helper:t,onChange:e=>r(typeof e==`string`?e:``)}):(0,k.jsxs)(P,{children:[(0,k.jsx)(`span`,{className:`label`,children:e}),(0,k.jsxs)(`span`,{className:`with-icon`,children:[(0,k.jsx)(`input`,{type:`text`,value:n,placeholder:`mdi:…`,onChange:e=>r(e.target.value)}),n&&(0,k.jsx)(p,{icon:n,size:`24px`})]}),t&&(0,k.jsx)(`small`,{children:t})]}),ut=({label:e,hint:t,value:n,onChange:r,accept:i})=>{let a=H(),o=(0,O.useMemo)(()=>n.startsWith(`media-source://`)?{media_content_id:n,media_content_type:i[0]}:void 0,[n,i]);return a?(0,k.jsx)(V,{selector:{media:{accept:i}},value:o,label:e,helper:t,onChange:e=>r(e?.media_content_id??``)}):(0,k.jsx)(U,{label:e,hint:t,value:n,onChange:r})},dt=(0,O.createContext)([]),ft=({children:e})=>{let t=w(le(e=>{let t={};for(let[n,r]of Object.entries(e.entities))t[n]=r.attributes.friendly_name||n;return t})),n=(0,O.useMemo)(()=>Object.entries(t).map(([e,t])=>({id:e,name:t})).sort((e,t)=>e.id.localeCompare(t.id)),[t]);return(0,k.jsx)(dt.Provider,{value:n,children:e})},pt=(e,t={},n,r)=>({entity:{...r?{include_entities:r}:{},...e?.length||n?{filter:{...e?.length?{domain:e}:{},...n?{integration:n}:{}}}:{},...t}}),mt=({value:e,domains:t,onChange:n})=>{let r=(0,O.useContext)(dt),i=(0,O.useId)(),a=(0,O.useMemo)(()=>t?.length?r.filter(e=>t.includes(e.id.split(`.`)[0])):r,[r,t]);return(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(`input`,{type:`text`,list:i,value:e,placeholder:t?.length?`${t[0]}.…`:`domain.object_id`,onChange:e=>n(e.target.value.trim())}),(0,k.jsx)(`datalist`,{id:i,children:a.map(e=>(0,k.jsx)(`option`,{value:e.id,children:e.name},e.id))})]})},J=({label:e,hint:t,value:n,onChange:r,domains:i,integration:a,include:o})=>{let s=H(),c=(0,O.useContext)(dt),l=v();if(s)return(0,k.jsx)(V,{selector:pt(i,{},a,o),value:n||void 0,label:e,helper:t,onChange:e=>r(typeof e==`string`?e:``)});let u=c.find(e=>e.id===n);return(0,k.jsxs)(P,{children:[(0,k.jsx)(`span`,{className:`label`,children:e}),(0,k.jsx)(mt,{value:n,domains:i,onChange:r}),n&&(0,k.jsx)(`small`,{children:u?u.name:l(`not_found`)}),t&&(0,k.jsx)(`small`,{children:t})]})},Y=({label:e,hint:t,value:n,onChange:r,domains:i,max:a,include:o})=>{let s=H(),c=v(),l=e=>r(a===void 0?e:e.slice(0,a));return s?(0,k.jsx)(V,{selector:pt(i,{multiple:!0,reorder:!0},void 0,o),value:n,label:e,helper:t,onChange:e=>l(Array.isArray(e)?e.filter(e=>typeof e==`string`):[])}):(0,k.jsxs)(P,{as:`div`,children:[(0,k.jsx)(`span`,{className:`label`,children:e}),n.map((e,t)=>(0,k.jsxs)(F,{$columns:`minmax(0, 1fr) auto`,children:[(0,k.jsx)(mt,{value:e,domains:i,onChange:e=>l(n.map((n,r)=>r===t?e:n))}),(0,k.jsx)(X,{index:t,length:n.length,onMove:e=>l(L(n,t,e)),onRemove:()=>l(n.filter((e,n)=>n!==t))})]},t)),(a===void 0||n.length<a)&&(0,k.jsx)(I,{type:`button`,className:`add`,onClick:()=>l([...n,``]),"data-tip":c(`add`),"aria-label":c(`add`),children:(0,k.jsx)(p,{icon:`mdi:plus`})}),t&&(0,k.jsx)(`small`,{children:t})]})},X=({index:e,length:t,onMove:n,onRemove:r,onDuplicate:i})=>{let a=v();return(0,k.jsxs)(`span`,{className:`list-controls`,children:[(0,k.jsx)(I,{type:`button`,disabled:e===0,onClick:()=>n(e-1),"data-tip":a(`move_up`),"aria-label":a(`move_up`),children:(0,k.jsx)(p,{icon:`mdi:arrow-up`})}),(0,k.jsx)(I,{type:`button`,disabled:e===t-1,onClick:()=>n(e+1),"data-tip":a(`move_down`),"aria-label":a(`move_down`),children:(0,k.jsx)(p,{icon:`mdi:arrow-down`})}),i&&(0,k.jsx)(I,{type:`button`,onClick:i,"data-tip":a(`duplicate`),"aria-label":a(`duplicate`),children:(0,k.jsx)(p,{icon:`mdi:content-copy`})}),(0,k.jsx)(I,{type:`button`,$danger:!0,onClick:r,"data-tip":a(`remove`),"aria-label":a(`remove`),children:(0,k.jsx)(p,{icon:`mdi:delete-outline`})})]})},Z=({title:e,lead:t})=>(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(`h2`,{children:e}),t&&(0,k.jsx)(`p`,{className:`lead`,children:t})]}),ht=u.span`
  margin-left: 8px;
  padding: 1px 8px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 400;
  background: var(--secondary-background-color, #282828);
  color: var(--secondary-text-color, #9b9b9b);
`,gt=({dashboards:e})=>{let t=v(),n=s(),[r,i]=(0,O.useState)(null);(0,O.useEffect)(()=>{n?.sendMessagePromise({type:`better_wall_dashboard/users`}).then(e=>i(e.users)).catch(()=>i([]))},[n]);let a=(0,O.useCallback)(async(e,t)=>{if(!n)return;i(n=>n?.map(n=>n.id===e.id?{...n,...t}:n)??null);let r=await n.sendMessagePromise({type:`better_wall_dashboard/save_user`,user_id:e.id,...t});i(t=>t?.map(t=>t.id===e.id?{...t,...r}:t)??null)},[n]);return(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(Z,{title:t(`tab_users`),lead:t(`lead_users`)}),r?.map(n=>(0,k.jsxs)(Le,{open:!n.is_admin||void 0,children:[(0,k.jsxs)(`summary`,{children:[(0,k.jsx)(p,{className:`icon`,icon:n.is_admin?`mdi:shield-account-outline`:`mdi:tablet`}),(0,k.jsxs)(`span`,{className:`text`,children:[(0,k.jsxs)(`span`,{children:[n.name,n.is_admin&&(0,k.jsx)(ht,{children:t(`admin`)}),!n.is_active&&(0,k.jsx)(ht,{children:t(`inactive`)})]}),(0,k.jsx)(`span`,{className:`secondary`,children:e.find(e=>e.id===n.dashboard)?.name??n.dashboard})]})]}),(0,k.jsxs)(`div`,{className:`fold-body`,children:[(0,k.jsx)(K,{label:t(`assigned_dashboard`),value:n.dashboard,options:e.map(e=>({value:e.id,label:e.name})),onChange:e=>a(n,{dashboard:e})}),(0,k.jsxs)(F,{children:[(0,k.jsx)(G,{label:t(`kiosk`),hint:t(`kiosk_user_hint`),value:n.kiosk,onChange:e=>a(n,{kiosk:e})}),(0,k.jsx)(G,{label:t(`start_page`),hint:t(`start_page_hint`),value:!!n.default_panel,onChange:e=>a(n,{default_panel:e})})]}),(0,k.jsx)(G,{label:t(`sidebar_only`),hint:t(`sidebar_only_hint`),value:n.sidebar_only,onChange:e=>a(n,{sidebar_only:e})})]})]},n.id))]})},_t=`/better_wall_dashboard/static/icon.png`,vt=u(Be)`
  .head {
    display: flex;
    align-items: center;
    gap: 14px;
    padding-right: 36px;
  }

  .head img {
    width: 48px;
    height: 48px;
    border-radius: 10px;
    object-fit: contain;
  }

  table th {
    text-align: left;
    font-weight: 400;
    padding: 2px 16px 2px 0;
    color: var(--secondary-text-color, #9b9b9b);
    white-space: nowrap;
  }

  table td {
    font-variant-numeric: tabular-nums;
  }

  a {
    color: var(--primary-color, #03a9f4);
  }

  .shut {
    position: absolute;
    top: 14px;
    right: 14px;
  }
`,yt=({open:e,onClose:t})=>{let n=v(),r=s(),i=(0,O.useRef)(null),[a,o]=(0,O.useState)(null),l=c();(0,O.useEffect)(()=>{let t=i.current;t&&(e&&!t.open&&t.showModal(),!e&&t.open&&t.close())}),(0,O.useEffect)(()=>{e&&r?.sendMessagePromise({type:`better_wall_dashboard/version`}).then(o).catch(()=>void 0)},[e,r]);let u=!!(l&&a&&a.app!==l);return(0,k.jsxs)(vt,{ref:i,tabIndex:-1,onClose:()=>e&&t(),onClick:e=>e.target===e.currentTarget&&t(),children:[(0,k.jsxs)(`div`,{className:`head`,children:[(0,k.jsx)(`img`,{src:_t,alt:``}),(0,k.jsx)(`h2`,{children:`Better Wall Dashboard`})]}),(0,k.jsx)(`p`,{className:`muted`,children:n(`about_blurb`)}),(0,k.jsx)(`table`,{children:(0,k.jsxs)(`tbody`,{children:[(0,k.jsxs)(`tr`,{children:[(0,k.jsx)(`th`,{children:n(`about_version`)}),(0,k.jsx)(`td`,{children:a?.version??`–`})]}),(0,k.jsxs)(`tr`,{children:[(0,k.jsx)(`th`,{children:n(`about_page`)}),(0,k.jsx)(`td`,{children:l?l.slice(0,12):`–`})]})]})}),u&&(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(`p`,{children:n(`update_available`)}),(0,k.jsx)(A,{appearance:`filled`,icon:`mdi:reload`,onClick:()=>{let e=m(),t=null;if(e&&a){let n=new URL(e);n.searchParams.set(`v`,a.app),t=n.toString()}d(t)},children:n(`reload`)})]}),(a?.documentation||a?.issues)&&(0,k.jsxs)(`p`,{children:[a.documentation&&(0,k.jsx)(`a`,{href:a.documentation,target:`_blank`,rel:`noopener noreferrer`,children:n(`about_repo`)}),a.documentation&&a.issues&&` · `,a.issues&&(0,k.jsx)(`a`,{href:a.issues,target:`_blank`,rel:`noopener noreferrer`,children:n(`about_issues`)})]}),(0,k.jsx)(I,{type:`button`,className:`shut`,"aria-label":n(`close`),"data-tip":n(`close`),onClick:t,children:(0,k.jsx)(p,{icon:`mdi:close`})})]})},bt=({request:e,onAnswer:t})=>{let n=v(),r=(0,O.useRef)(null);return(0,O.useEffect)(()=>{let t=r.current;t&&(e&&!t.open&&t.showModal(),!e&&t.open&&t.close())}),(0,k.jsx)(Be,{ref:r,role:`alertdialog`,tabIndex:-1,onCancel:e=>{e.preventDefault(),t(!1)},onClick:e=>e.target===e.currentTarget&&t(!1),children:e&&(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(`h2`,{children:e.title}),e.text&&(0,k.jsx)(`p`,{className:`muted`,children:e.text}),(0,k.jsxs)(`div`,{className:`actions`,children:[(0,k.jsx)(A,{appearance:`plain`,onClick:()=>t(!1),children:n(`cancel`)}),(0,k.jsx)(A,{appearance:`accent`,danger:e.danger,onClick:()=>t(!0),children:e.confirm})]})]})})};function xt(){let[e,t]=(0,O.useState)(null);return{confirm:(0,O.useCallback)(e=>new Promise(n=>t({...e,resolve:n})),[]),dialog:(0,k.jsx)(bt,{request:e,onAnswer:n=>{e?.resolve(n),t(null)}})}}var St=(0,O.createContext)([]);function Ct(){return(0,O.useContext)(St)}function wt(e){let t=document.querySelector(`home-assistant`);return t?(t.dispatchEvent(new CustomEvent(`hass-notification`,{bubbles:!0,composed:!0,detail:{message:e,dismissable:!0}})),!0):!1}var Tt=({draft:e,update:t})=>{let n=v(),r=n=>t({...e,background:{...e.background,...n}});return(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(Z,{title:n(`tab_general`),lead:n(`lead_general`)}),(0,k.jsxs)(N,{children:[(0,k.jsx)(U,{label:n(`name`),value:e.name,onChange:n=>t({...e,name:n})}),(0,k.jsx)(K,{label:n(`popup_close`),hint:n(`popup_close_hint`),value:String(e.popup_close_minutes??2),options:[0,1,2,5,10,30].map(e=>({value:String(e),label:e?n(`popup_close_after`,{minutes:e}):n(`popup_close_never`)})),onChange:n=>t({...e,popup_close_minutes:Number(n)})}),(0,k.jsx)(G,{label:n(`hide_toasts`),hint:n(`hide_toasts_hint`),value:e.hide_toasts??!1,onChange:n=>t({...e,hide_toasts:n})})]}),(0,k.jsxs)(N,{children:[(0,k.jsx)(`h3`,{children:n(`background`)}),(0,k.jsx)(K,{label:n(`background_mode`),value:e.background.mode??`image`,options:[{value:`image`,label:n(`background_mode_image`)},{value:`color`,label:n(`background_mode_color`)}],onChange:e=>r({mode:e===`color`?`color`:`image`})}),e.background.mode===`color`?(0,k.jsx)(ct,{label:n(`background_color`),value:e.background.color??`#131313`,onChange:e=>r({color:e})}):(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(ut,{label:n(`background_media`),hint:n(`background_media_hint`),accept:[`image/*`],value:e.background.image,onChange:e=>r({image:e})}),(0,k.jsx)(U,{label:n(`background_image`),hint:n(`background_image_hint`),type:`url`,value:e.background.image.startsWith(`media-source://`)?``:e.background.image,onChange:e=>r({image:e})}),(0,k.jsxs)(F,{children:[(0,k.jsx)(at,{label:n(`background_dim`),value:e.background.dim,min:0,max:95,step:5,unit:`%`,scale:100,onChange:e=>r({dim:e})}),(0,k.jsx)(at,{label:n(`background_blur`),value:e.background.blur,min:0,max:40,step:1,unit:`px`,onChange:e=>r({blur:e})})]})]})]}),(0,k.jsxs)(N,{children:[(0,k.jsx)(`h3`,{children:n(`security_heading`)}),(0,k.jsx)(U,{label:n(`pin`),hint:n(`pin_hint`),type:`password`,value:e.pin??``,onChange:n=>t({...e,pin:n.replace(/\D/g,``).slice(0,8)})})]})]})},Et=6,Dt=[{type:`state`,label:`rule_state`},{type:`numeric`,label:`rule_numeric`},{type:`time`,label:`rule_time`},{type:`sun`,label:`rule_sun`},{type:`home`,label:`rule_home`}],Ot=e=>{switch(e){case`state`:return{type:e,entity:``,state:``,not:!1};case`numeric`:return{type:e,entity:``,above:null,below:null};case`time`:return{type:e,after:``,before:``};case`sun`:return{type:e,when:`night`};case`home`:return{type:e,who:`anyone`}}},kt=u.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 12px;
  border: 1px solid var(--divider-color, rgba(255, 255, 255, 0.12));
  border-radius: 12px;

  .head {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    gap: 8px;
    align-items: center;
  }
`,At=e=>{let t=Number(e.replace(`,`,`.`));return e.trim()===``||!Number.isFinite(t)?null:t},jt=({rule:e,onChange:t})=>{let n=v();switch(e.type){case`state`:return(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(J,{label:n(`entity`),value:e.entity,onChange:n=>t({...e,entity:n})}),(0,k.jsx)(U,{label:n(`rule_state_value`),hint:n(`rule_state_value_hint`),value:e.state,onChange:n=>t({...e,state:n})}),(0,k.jsx)(G,{label:n(`rule_not`),value:e.not,onChange:n=>t({...e,not:n})})]});case`numeric`:return(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(J,{label:n(`entity`),value:e.entity,onChange:n=>t({...e,entity:n})}),(0,k.jsxs)(F,{children:[(0,k.jsx)(U,{label:n(`rule_above`),value:e.above===null?``:String(e.above),onChange:n=>t({...e,above:At(n)})}),(0,k.jsx)(U,{label:n(`rule_below`),value:e.below===null?``:String(e.below),onChange:n=>t({...e,below:At(n)})})]})]});case`time`:return(0,k.jsxs)(F,{children:[(0,k.jsx)(lt,{label:n(`rule_after`),value:e.after,onChange:n=>t({...e,after:n})}),(0,k.jsx)(lt,{label:n(`rule_before`),hint:n(`rule_before_hint`),value:e.before,onChange:n=>t({...e,before:n})})]});case`sun`:return(0,k.jsx)(K,{label:n(`rule_sun`),value:e.when,options:[{value:`day`,label:n(`rule_day`)},{value:`night`,label:n(`rule_night`)}],onChange:n=>t({...e,when:n===`day`?`day`:`night`})});case`home`:return(0,k.jsx)(K,{label:n(`rule_home`),value:e.who,options:[{value:`anyone`,label:n(`rule_anyone`)},{value:`nobody`,label:n(`rule_nobody`)}],onChange:n=>t({...e,who:n===`nobody`?`nobody`:`anyone`})})}},Mt=({rules:e,onChange:t})=>{let n=v();return(0,k.jsxs)(P,{as:`div`,children:[(0,k.jsx)(`span`,{className:`label`,children:n(`rules`)}),(0,k.jsx)(`small`,{children:n(`rules_hint`)}),e.map((r,i)=>(0,k.jsxs)(kt,{children:[(0,k.jsxs)(`div`,{className:`head`,children:[(0,k.jsx)(K,{label:n(`rule_type`),value:r.type,options:Dt.map(e=>({value:e.type,label:n(e.label)})),onChange:n=>t(B(e,i,Ot(n)))}),(0,k.jsx)(X,{index:i,length:e.length,onMove:n=>t(L(e,i,n)),onRemove:()=>t(e.filter((e,t)=>t!==i))})]}),(0,k.jsx)(jt,{rule:r,onChange:n=>t(B(e,i,n))})]},i)),(0,k.jsx)(`div`,{children:(0,k.jsx)(A,{icon:`mdi:plus`,disabled:e.length>=Et,onClick:()=>t([...e,Ot(`state`)]),children:n(`add_rule`)})})]})},Nt=({item:e})=>{let t=g(e.entity||void 0),n=v(),r=e.name||t?.attributes.friendly_name||e.entity||n(`not_set`);return(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(p,{className:`icon`,icon:e.icon||t?.attributes.icon||_(e.entity)}),(0,k.jsxs)(`span`,{className:`text`,children:[(0,k.jsx)(`span`,{children:r}),e.entity&&(0,k.jsxs)(`span`,{className:`secondary`,children:[e.entity,e.rules?.length?` · ${e.rules.length===1?n(`rules_one`):n(`rules_count`,{count:e.rules.length})}`:``]})]})]})};function Q({items:e,max:t,domains:n,addLabel:r,withRules:i=!1,create:a,named:o=!0,extra:s,onChange:c}){let l=v(),u=(t,n)=>c(B(e,t,{...e[t],...n})),d=()=>a?.()??{id:R(),entity:``,name:``,icon:``,...i?{rules:[]}:{}};return(0,k.jsxs)(k.Fragment,{children:[e.length===0&&(0,k.jsxs)(Re,{children:[(0,k.jsx)(p,{icon:`mdi:playlist-plus`}),(0,k.jsx)(`span`,{children:l(`empty_list`)})]}),e.map((t,r)=>(0,k.jsxs)(Le,{open:!t.entity||void 0,children:[(0,k.jsxs)(`summary`,{children:[(0,k.jsx)(Nt,{item:t}),(0,k.jsx)(`span`,{onClick:e=>e.preventDefault(),children:(0,k.jsx)(X,{index:r,length:e.length,onMove:t=>c(L(e,r,t)),onRemove:()=>c(e.filter((e,t)=>t!==r))})})]}),(0,k.jsxs)(`div`,{className:`fold-body`,children:[(0,k.jsx)(J,{label:l(`entity`),value:t.entity,domains:n,onChange:e=>u(r,{entity:e})}),o?(0,k.jsxs)(F,{children:[(0,k.jsx)(U,{label:l(`name`),hint:l(`name_hint`),value:t.name,onChange:e=>u(r,{name:e})}),(0,k.jsx)(q,{label:l(`icon`),value:t.icon,onChange:e=>u(r,{icon:e})})]}):(0,k.jsx)(q,{label:l(`icon`),hint:l(`status_icon_hint`),value:t.icon,onChange:e=>u(r,{icon:e})}),s?.(t,e=>u(r,e)),i&&(0,k.jsx)(Mt,{rules:t.rules??[],onChange:e=>u(r,{rules:e})})]})]},t.id)),(0,k.jsx)(`div`,{children:(0,k.jsxs)(A,{icon:`mdi:plus`,appearance:`filled`,disabled:e.length>=t,onClick:()=>c([...e,d()]),children:[r,` (`,e.length,`/`,t,`)`]})})]})}var Pt=({value:e,onChange:t})=>{let n=v(),r=w(le(e=>fe(e.entities,[]))),i=n=>t({...e,...n});return(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(G,{label:n(`batteries_enabled`),hint:n(`batteries_enabled_hint`),value:e.enabled,onChange:e=>i({enabled:e})}),(0,k.jsx)(G,{label:n(`batteries_hide_when_ok`),hint:n(`batteries_hide_when_ok_hint`),value:e.hide_when_ok,onChange:e=>i({hide_when_ok:e})}),(0,k.jsx)(G,{label:n(`batteries_only_critical`),hint:n(`batteries_only_critical_hint`),value:e.only_critical,onChange:e=>i({only_critical:e})}),(0,k.jsx)(W,{label:n(`batteries_threshold`),hint:n(`batteries_threshold_hint`),value:e.threshold,min:5,max:90,unit:`%`,onChange:e=>i({threshold:Math.max(5,Math.min(90,e))})}),(0,k.jsx)(Y,{label:n(`batteries_hidden`),hint:n(`batteries_hidden_hint`),value:e.hidden,domains:[`sensor`,`binary_sensor`],include:r,onChange:e=>i({hidden:e})})]})},Ft=[`input_boolean`,`switch`,`binary_sensor`],It=({draft:e,update:t,part:n})=>{let r=v(),i=Ct(),a=e.sidebar,o=n=>t({...e,sidebar:n}),s=(e,t)=>o({...a,[e]:{...a[e],...t}}),c=j.find(e=>e.part===n)?.label??`tab_sidebar`,l=(0,k.jsx)(Z,{title:r(c),lead:r(`lead_${n}`)});switch(n){case`clock`:return(0,k.jsxs)(k.Fragment,{children:[l,(0,k.jsxs)(N,{children:[(0,k.jsx)(K,{label:r(`clock_style`),value:a.clock?.style??`digital`,options:[{value:`digital`,label:r(`clock_digital`)},{value:`analog`,label:r(`clock_analog`)}],onChange:e=>s(`clock`,{style:e})}),(0,k.jsx)(G,{label:r(`clock_seconds`),value:!!a.clock?.seconds,onChange:e=>s(`clock`,{seconds:e})})]})]});case`status`:return(0,k.jsxs)(k.Fragment,{children:[l,(0,k.jsxs)(N,{children:[(0,k.jsx)(`h3`,{children:r(`status_icons`)}),(0,k.jsx)(`p`,{children:r(`status_icons_hint`)}),(0,k.jsx)(Q,{items:a.status.icons??[],max:T.statusIcons,domains:Ft,addLabel:r(`add_status_icon`),onChange:e=>s(`status`,{icons:e})})]}),(0,k.jsxs)(N,{children:[(0,k.jsx)(`h3`,{children:r(`wifi_heading`)}),(0,k.jsx)(J,{label:r(`wifi_signal`),hint:r(`wifi_signal_hint`),value:a.status.wifi_signal,domains:[`sensor`],onChange:e=>s(`status`,{wifi_signal:e})})]}),(0,k.jsxs)(N,{children:[(0,k.jsx)(`h3`,{children:r(`guest_wifi`)}),(0,k.jsx)(J,{label:r(`guest_qr_image`),hint:r(`guest_qr_image_hint`),value:a.guest_wifi.qr_image,domains:[`image`],onChange:e=>s(`guest_wifi`,{qr_image:e})}),(0,k.jsxs)(F,{children:[(0,k.jsx)(U,{label:r(`network`),value:a.guest_wifi.ssid,onChange:e=>s(`guest_wifi`,{ssid:e})}),(0,k.jsx)(U,{label:r(`password`),type:`password`,value:a.guest_wifi.password,onChange:e=>s(`guest_wifi`,{password:e})})]}),(0,k.jsxs)(F,{children:[(0,k.jsx)(K,{label:r(`security`),value:a.guest_wifi.security,options:[{value:`WPA`,label:`WPA/WPA2/WPA3`},{value:`WEP`,label:`WEP`},{value:`nopass`,label:r(`open_network`)}],onChange:e=>s(`guest_wifi`,{security:e})}),(0,k.jsx)(G,{label:r(`hidden_network`),value:a.guest_wifi.hidden,onChange:e=>s(`guest_wifi`,{hidden:e})})]})]})]});case`climate`:return(0,k.jsxs)(k.Fragment,{children:[l,(0,k.jsxs)(N,{children:[(0,k.jsx)(J,{label:r(`temperature`),value:a.climate.temperature,domains:[`sensor`],onChange:e=>s(`climate`,{temperature:e})}),(0,k.jsx)(J,{label:r(`humidity`),value:a.climate.humidity,domains:[`sensor`],onChange:e=>s(`climate`,{humidity:e})}),(0,k.jsx)(W,{label:r(`hours`),value:a.climate.hours,min:1,max:168,unit:`h`,onChange:e=>s(`climate`,{hours:e})})]})]});case`persons`:return(0,k.jsxs)(k.Fragment,{children:[l,(0,k.jsx)(Y,{label:r(`persons`),value:a.persons,domains:[`person`],onChange:e=>o({...a,persons:e})})]});case`openings`:return(0,k.jsxs)(k.Fragment,{children:[l,(0,k.jsx)(Y,{label:r(`openings`),hint:r(`openings_hint`),value:a.openings,domains:[`binary_sensor`,`cover`,`lock`,`sensor`],onChange:e=>o({...a,openings:e})}),(0,k.jsx)(G,{label:r(`openings_hide_when_closed`),hint:r(`openings_hide_when_closed_hint`),value:a.openings_view?.hide_when_closed??!1,onChange:e=>o({...a,openings_view:{only_open:!1,...a.openings_view,hide_when_closed:e}})}),(0,k.jsx)(G,{label:r(`openings_only_open`),hint:r(`openings_only_open_hint`),value:a.openings_view?.only_open??!1,onChange:e=>o({...a,openings_view:{hide_when_closed:!1,...a.openings_view,only_open:e}})})]});case`travel`:return(0,k.jsxs)(k.Fragment,{children:[l,(0,k.jsxs)(N,{children:[(0,k.jsx)(J,{label:r(`travel_sensor`),value:a.travel.entity,domains:[`sensor`],onChange:e=>s(`travel`,{entity:e})}),(0,k.jsx)(U,{label:r(`name`),hint:r(`travel_name_hint`),value:a.travel.name,onChange:e=>s(`travel`,{name:e})})]}),(0,k.jsxs)(N,{children:[(0,k.jsx)(`h3`,{children:r(`map`)}),(0,k.jsx)(U,{label:r(`maps_api_key`),hint:r(`maps_api_key_hint`),type:`password`,value:a.travel.maps_api_key,onChange:e=>s(`travel`,{maps_api_key:e})}),(0,k.jsx)(U,{label:r(`map_url`),hint:r(`map_url_hint`),type:`url`,value:a.travel.map_url,onChange:e=>s(`travel`,{map_url:e})}),(0,k.jsx)(J,{label:r(`travel_work_zone`),hint:r(`travel_work_zone_hint`),value:a.travel.work_zone??``,domains:[`zone`],onChange:e=>s(`travel`,{work_zone:e})}),(0,k.jsx)(U,{label:r(`travel_work_address`),hint:r(`travel_work_address_hint`),value:a.travel.work_address??``,onChange:e=>s(`travel`,{work_address:e})})]})]});case`quick`:return(0,k.jsxs)(k.Fragment,{children:[l,(0,k.jsx)(Q,{items:a.quick_actions,max:T.quickActions,addLabel:r(`add_quick_action`),withRules:!0,onChange:e=>o({...a,quick_actions:e})})]});case`calendar`:return(0,k.jsxs)(k.Fragment,{children:[l,(0,k.jsxs)(N,{children:[(0,k.jsx)(Y,{label:r(`calendars`),value:a.calendar.entities,domains:[`calendar`],onChange:e=>s(`calendar`,{entities:e})}),(0,k.jsx)(W,{label:r(`days`),hint:r(`calendar_days_hint`),value:a.calendar.days,min:1,max:T.calendarDays,onChange:e=>s(`calendar`,{days:e})})]})]});case`weather`:return(0,k.jsxs)(k.Fragment,{children:[l,(0,k.jsxs)(N,{children:[(0,k.jsx)(J,{label:r(`weather_entity`),value:a.weather.entity,domains:[`weather`],onChange:e=>s(`weather`,{entity:e})}),(0,k.jsx)(J,{label:r(`outdoor_temperature`),hint:r(`outdoor_temperature_hint`),value:a.weather.temperature,domains:[`sensor`],onChange:e=>s(`weather`,{temperature:e})})]})]});case`notifications`:return(0,k.jsxs)(k.Fragment,{children:[l,(0,k.jsxs)(N,{children:[(0,k.jsx)(G,{label:r(`notifications_enabled`),value:a.notifications.enabled,onChange:e=>s(`notifications`,{enabled:e})}),(0,k.jsx)(it,{label:r(`notifications_prefix`),hint:r(`notifications_prefix_hint`),suggestions:ae([...i,e]),value:ue(a.notifications),onChange:e=>s(`notifications`,{prefixes:e})})]}),(0,k.jsxs)(N,{children:[(0,k.jsx)(`h3`,{children:r(`settings`)}),(0,k.jsx)(G,{label:r(`settings_enabled`),hint:r(`settings_enabled_hint`),value:a.settings?.enabled!==!1,onChange:e=>s(`settings`,{enabled:e})})]})]});case`system`:return(0,k.jsxs)(k.Fragment,{children:[l,(0,k.jsx)(Q,{items:a.system,max:T.system,domains:[`sensor`],addLabel:r(`add_statistic`),onChange:e=>o({...a,system:e})}),(0,k.jsxs)(N,{children:[(0,k.jsx)(`h3`,{children:r(`system_buttons`)}),(0,k.jsx)(`p`,{children:r(`system_buttons_hint`)}),(0,k.jsx)(Q,{items:a.system_buttons??[],max:T.systemButtons,domains:[`button`,`input_button`,`script`,`scene`,`automation`,`switch`,`input_boolean`],addLabel:r(`add_system_button`),create:()=>({id:R(),entity:``,name:``,icon:``,confirm:!1,on_name:``,off_name:``}),extra:(e,t)=>(0,k.jsxs)(k.Fragment,{children:[/^(switch|input_boolean|light|fan)\./.test(e.entity)&&(0,k.jsxs)(k.Fragment,{children:[(0,k.jsxs)(F,{children:[(0,k.jsx)(U,{label:r(`system_button_on_name`),value:e.on_name??``,onChange:e=>t({on_name:e})}),(0,k.jsx)(U,{label:r(`system_button_off_name`),value:e.off_name??``,onChange:e=>t({off_name:e})})]}),(0,k.jsx)(`p`,{children:r(`system_button_names_hint`)})]}),(0,k.jsx)(G,{label:r(`system_button_confirm_option`),hint:r(`system_button_confirm_option_hint`),value:e.confirm,onChange:e=>t({confirm:e})})]}),onChange:e=>o({...a,system_buttons:e})})]})]});case`batteries`:return(0,k.jsxs)(k.Fragment,{children:[l,(0,k.jsx)(Pt,{value:a.batteries??se,onChange:e=>o({...a,batteries:e})})]})}},Lt=u.textarea`
  min-height: 55vh;
  padding: 12px;
  border-radius: 8px;
  border: 1px solid var(--divider-color, rgba(225, 225, 225, 0.12));
  background: var(--code-editor-background-color, var(--secondary-background-color, #282828));
  color: inherit;
  font-family: var(--ha-font-family-code, ui-monospace, monospace);
  font-size: 13px;
  resize: vertical;
`,Rt=u.p`
  margin: 0;
  color: var(--error-color, #db4437);
`,zt=({draft:e,update:t})=>{let n=v(),[r,i]=(0,O.useState)(()=>JSON.stringify(e,null,2)),[a,o]=(0,O.useState)(!1);return(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(Z,{title:n(`tab_json`),lead:n(`json_hint`)}),(0,k.jsx)(Lt,{value:r,spellCheck:!1,onChange:e=>{i(e.target.value),o(!1)}}),a&&(0,k.jsx)(Rt,{children:n(`json_invalid`)}),(0,k.jsx)(`div`,{children:(0,k.jsx)(A,{icon:`mdi:check`,appearance:`filled`,onClick:()=>{try{t({...JSON.parse(r),id:e.id})}catch{o(!0)}},children:n(`apply`)})})]})};function Bt(){let e=w(e=>{let t=new Set(Object.values(e.entitiesRegistryDisplay).map(e=>e.platform));return _e.filter(e=>!e.integration||[e.integration].flat().some(e=>t.has(e))).map(e=>e.type).join(` `)});return _e.filter(t=>e.split(` `).includes(t.type))}function Vt(e){let t=w(t=>{if(!e?.pickerEntities)return null;let n=t.entitiesRegistryDisplay;return e.pickerEntities(t.entities,e=>n[e]?.platform,e=>n[e]).join(` `)});return(0,O.useMemo)(()=>t===null?void 0:t.split(` `).filter(Boolean),[t])}var Ht=({tile:e,onChange:t})=>{let n=v(),r=g(ee(e.entity||void 0))?.attributes.options??[],i=Array.isArray(e.options.hidden_scenes)?e.options.hidden_scenes:[],a=n=>t({...e.options,...n});return(0,k.jsxs)(k.Fragment,{children:[r.length>0&&(0,k.jsxs)(P,{as:`div`,children:[(0,k.jsx)(`span`,{className:`label`,children:n(`bl_shown_scenes`)}),(0,k.jsx)(`small`,{children:n(`bl_shown_scenes_hint`)}),r.map(e=>(0,k.jsx)(G,{label:e,value:!i.includes(e),onChange:t=>a({hidden_scenes:t?i.filter(t=>t!==e):[...i.filter(e=>r.includes(e)),e]})},e))]}),(0,k.jsx)(G,{label:n(`light_hide_presets`),hint:n(`light_hide_presets_hint`),value:e.options.hide_presets===!0,onChange:e=>a({hide_presets:e})}),(0,k.jsxs)(F,{children:[(0,k.jsx)(J,{label:n(`bl_button_entity`),hint:n(`bl_button_entity_hint`),value:typeof e.options.button_entity==`string`?e.options.button_entity:``,onChange:e=>a({button_entity:e})}),(0,k.jsx)(q,{label:n(`bl_button_icon`),value:typeof e.options.button_icon==`string`?e.options.button_icon:``,onChange:e=>a({button_icon:e})})]})]})},Ut=u(Be)`
  width: min(760px, calc(100vw - 32px));

  .types {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
    gap: 12px;
  }

  /* A card per type, as Home Assistant's card picker has them. */
  .type {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
    padding: 16px;
    border-radius: 16px;
    border: 1px solid var(--divider-color, rgba(255, 255, 255, 0.12));
    background: var(--secondary-background-color, rgba(255, 255, 255, 0.03));
    color: inherit;
    font: inherit;
    text-align: left;
    cursor: pointer;
    transition:
      border-color 0.2s ease,
      background 0.2s ease;
  }

  .type:hover,
  .type:focus-visible {
    border-color: var(--primary-color, #03a9f4);
    outline: none;
  }

  .type .icon {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    font-size: 22px;
    background: color-mix(in srgb, var(--primary-color, #03a9f4) 18%, transparent);
    color: var(--primary-color, #03a9f4);
  }

  .type .name {
    font-weight: 500;
  }

  .type .description {
    font-size: 13px;
    line-height: 1.4;
    color: var(--secondary-text-color, #9b9b9b);
  }
`,Wt=({open:e,types:t,onPick:n,onClose:r})=>{let i=v(),a=(0,O.useRef)(null);return(0,O.useEffect)(()=>{let t=a.current;t&&(e&&!t.open&&t.isConnected&&t.showModal(),!e&&t.open&&t.close())}),(0,k.jsx)(Ut,{ref:a,tabIndex:-1,onCancel:e=>{e.preventDefault(),r()},onClick:e=>e.target===e.currentTarget&&r(),children:e&&(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(`h2`,{children:i(`pick_tile`)}),(0,k.jsx)(`p`,{className:`muted`,children:i(`pick_tile_hint`)}),(0,k.jsx)(`div`,{className:`types`,children:t.map(e=>(0,k.jsxs)(`button`,{type:`button`,className:`type`,onClick:()=>n(e.type),children:[(0,k.jsx)(`span`,{className:`icon`,children:(0,k.jsx)(p,{icon:e.icon})}),(0,k.jsx)(`span`,{className:`name`,children:i(e.label)}),(0,k.jsx)(`span`,{className:`description`,children:i(e.description)})]},e.type))}),(0,k.jsx)(`div`,{className:`actions`,children:(0,k.jsx)(A,{appearance:`plain`,onClick:r,children:i(`cancel`)})})]})})},Gt=({value:e,onChange:t})=>{let n=v(),r=H(),i=D();return r?(0,k.jsx)(V,{selector:{select:{mode:`dropdown`,custom_value:!0,options:[...e&&!i.some(t=>t.id===e)?[{value:e,label:e}]:[],...i.map(e=>({value:e.id,label:e.name}))]}},value:e,label:n(`media_preset_app_id`),helper:n(`media_preset_app_hint`),onChange:e=>t(typeof e==`string`?e:``)}):(0,k.jsxs)(P,{children:[(0,k.jsx)(`span`,{className:`label`,children:n(`media_preset_app_id`)}),(0,k.jsx)(`input`,{type:`text`,list:`bwd-apps`,value:e,onChange:e=>t(e.target.value)}),(0,k.jsx)(`datalist`,{id:`bwd-apps`,children:i.map(e=>(0,k.jsx)(`option`,{value:e.id,children:e.name},e.id))}),(0,k.jsx)(`small`,{children:n(`media_preset_app_hint`)})]})},Kt=({device:e,patch:t})=>{let n=v(),r=g(e.entity||void 0),i=Array.isArray(r?.attributes.source_list)&&r.attributes.source_list.length>0;return(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(J,{label:n(`media_device_info`),hint:n(`media_device_info_hint`),domains:[`sensor`,`input_text`,`select`],value:e.info,onChange:e=>t({info:e})}),(i||e.sources)&&(0,k.jsx)(G,{label:n(`media_device_sources`),hint:n(`media_device_sources_hint`),value:e.sources,onChange:e=>t({sources:e})})]})},qt=({preset:e,onChange:t})=>{let n=v(),r=g(e.entity||void 0),i=Array.isArray(r?.attributes.source_list)?r.attributes.source_list:[];return e.kind===`run`?null:e.kind===`source`&&i.length?(0,k.jsx)(K,{label:n(`media_preset_value`),value:e.value,options:[...new Set([...e.value?[e.value]:[],...i])].map(e=>({value:e,label:e})),onChange:t}):e.kind===`app`?(0,k.jsx)(Gt,{value:e.value,onChange:t}):(0,k.jsx)(U,{label:n(`media_preset_value`),value:e.value,onChange:t})},Jt={bed:7,subs:2,heights:4},Yt=({tile:e,onChange:a})=>{let o=v(),s=ne(e.entity,e.options),c=t=>a({...e.options,...t}),l=s.layout??Jt,u=e=>c({speakers:de({...l,...e})}),d=e=>e.map(e=>({value:String(e),label:String(e)}));return(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(Y,{label:o(`media_players`),hint:o(`media_players_hint`),domains:[`media_player`],max:6,value:s.players.filter(t=>t!==e.entity),onChange:e=>c({players:e})}),(0,k.jsx)(Y,{label:o(`media_no_art`),hint:o(`media_no_art_hint`),domains:[`media_player`],include:s.players,value:s.noArt,onChange:e=>c({no_art:e})}),(0,k.jsxs)(F,{children:[(0,k.jsx)(J,{label:o(`media_power_entity`),hint:o(`media_power_entity_hint`),domains:t,value:typeof e.options.power==`string`?e.options.power:``,onChange:e=>c({power:e})}),(0,k.jsx)(J,{label:o(`media_volume_entity`),hint:o(`media_volume_entity_hint`),domains:[`media_player`],value:typeof e.options.volume==`string`?e.options.volume:``,onChange:e=>c({volume:e})})]}),(0,k.jsx)(G,{label:o(`media_hide_controls_off`),hint:o(`media_hide_controls_off_hint`),value:s.hideControlsOff,onChange:e=>c({hide_controls_off:e})}),(0,k.jsx)(K,{label:o(`media_volume_unit`),value:s.volumeUnit,options:oe.map(e=>({value:e,label:o(`media_volume_${e}`)})),onChange:e=>c({volume_unit:e})}),(0,k.jsxs)(P,{as:`div`,children:[(0,k.jsx)(`span`,{className:`label`,children:o(`media_presets`)}),(0,k.jsx)(`small`,{children:o(`media_presets_hint`)})]}),(0,k.jsx)(Q,{items:s.presets,max:8,domains:[`media_player`,`script`,`scene`,`button`,`input_button`],addLabel:o(`add_media_preset`),create:()=>({id:R(),entity:``,name:``,icon:``,kind:`source`,value:``}),extra:(e,t)=>(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(K,{label:o(`media_preset_kind`),value:e.kind,options:y.map(e=>({value:e,label:o(`media_preset_${e}`)})),onChange:e=>t({kind:e,value:``})}),(0,k.jsx)(qt,{preset:e,onChange:e=>t({value:e})})]}),onChange:e=>c({presets:e})}),(0,k.jsxs)(P,{as:`div`,children:[(0,k.jsx)(`span`,{className:`label`,children:o(`media_switches`)}),(0,k.jsx)(`small`,{children:o(`media_switches_hint`)})]}),(0,k.jsx)(U,{label:o(`media_switches_title`),value:s.switchesTitle,onChange:e=>c({switches_title:e})}),(0,k.jsx)(Q,{items:s.switches,max:4,domains:[`switch`,`input_boolean`,`light`],addLabel:o(`add_media_switch`),create:()=>({id:R(),entity:``,name:``,icon:``,subs:[]}),extra:(e,t)=>s.layout&&s.layout.subs>0?(0,k.jsxs)(P,{as:`div`,children:[(0,k.jsx)(`span`,{className:`label`,children:o(`media_switch_subs`)}),(0,k.jsx)(`small`,{children:o(`media_switch_subs_hint`)}),r.slice(0,s.layout.subs).map(n=>(0,k.jsx)(G,{label:o(`speaker_${n}`),value:e.subs.includes(n),onChange:r=>t({subs:r?[...e.subs,n]:e.subs.filter(e=>e!==n)})},n))]}):null,onChange:e=>c({switches:e})}),(0,k.jsxs)(P,{as:`div`,children:[(0,k.jsx)(`span`,{className:`label`,children:o(`media_devices`)}),(0,k.jsx)(`small`,{children:o(`media_devices_hint`)})]}),(0,k.jsx)(Q,{items:s.devices,max:4,domains:[`media_player`,`remote`,`switch`],addLabel:o(`add_media_device`),create:()=>({id:R(),entity:``,name:``,icon:``,info:``,sources:!1}),extra:(e,t)=>(0,k.jsx)(Kt,{device:e,patch:t}),onChange:e=>c({devices:e})}),(0,k.jsxs)(P,{as:`div`,children:[(0,k.jsx)(`span`,{className:`label`,children:o(`media_extra`)}),(0,k.jsx)(`small`,{children:o(`media_extra_hint`)})]}),(0,k.jsx)(J,{label:o(`entity`),domains:[`switch`,`input_boolean`,`light`,`fan`,`script`,`scene`,`button`,`input_button`,`automation`],value:s.extra.entity,onChange:e=>c({extra_entity:e})}),s.extra.entity&&(0,k.jsxs)(F,{children:[(0,k.jsx)(U,{label:o(`name`),hint:o(`name_hint`),value:s.extra.name,onChange:e=>c({extra_name:e})}),(0,k.jsx)(q,{label:o(`icon`),value:s.extra.icon,onChange:e=>c({extra_icon:e})})]}),s.extra.entity&&(0,k.jsx)(U,{label:o(`media_extra_title`),hint:o(`media_extra_title_hint`),value:s.extra.title,onChange:e=>c({extra_title:e})}),(0,k.jsxs)(P,{as:`div`,children:[(0,k.jsx)(`span`,{className:`label`,children:o(`media_more`)}),(0,k.jsx)(`small`,{children:o(`media_more_hint`)})]}),(0,k.jsx)(Q,{items:s.more,max:8,domains:[`select`,`input_select`,`switch`,`input_boolean`,`light`,`fan`,`script`,`scene`,`button`,`input_button`,`automation`],addLabel:o(`add_media_more`),create:()=>({id:R(),entity:``,name:``,icon:``,shownWhile:``}),extra:(e,t)=>(0,k.jsx)(J,{label:o(`media_more_while`),hint:o(`media_more_while_hint`),value:e.shownWhile,onChange:e=>t({shownWhile:e})}),onChange:e=>c({more:e})}),(0,k.jsx)(J,{label:o(`media_night_entity`),hint:o(`media_night_entity_hint`),domains:[`switch`,`input_boolean`,`script`],value:s.night,onChange:e=>c({night:e})}),(0,k.jsx)(U,{label:o(`media_night_text`),value:s.nightText,onChange:e=>c({night_text:e})}),(0,k.jsx)(P,{as:`div`,children:(0,k.jsx)(`span`,{className:`label`,children:o(`media_sound_heading`)})}),(0,k.jsxs)(F,{children:[(0,k.jsx)(J,{label:o(`media_mode_entity`),hint:o(`media_mode_entity_hint`),domains:[`sensor`,`select`,`input_text`],value:s.modeEntity,onChange:e=>c({mode_entity:e})}),(0,k.jsx)(J,{label:o(`media_format_entity`),hint:o(`media_format_entity_hint`),domains:[`sensor`,`input_text`],value:s.formatEntity,onChange:e=>c({format_entity:e})})]}),(0,k.jsx)(G,{label:o(`media_layout`),hint:o(`media_layout_hint`),value:s.layout!==null,onChange:e=>c({speakers:e?de(l):``})}),s.layout&&(0,k.jsxs)(k.Fragment,{children:[(0,k.jsxs)(F,{children:[(0,k.jsx)(K,{label:o(`media_layout_bed`),value:String(l.bed),options:d(h),onChange:e=>u({bed:Number(e)})}),(0,k.jsx)(K,{label:o(`media_layout_subs`),value:String(l.subs),options:d(f),onChange:e=>u({subs:Number(e)})}),(0,k.jsx)(K,{label:o(`media_layout_heights`),value:String(l.heights),options:d(i),onChange:e=>u({heights:Number(e)})})]}),l.heights>0&&(0,k.jsxs)(F,{children:[(0,k.jsx)(K,{label:o(`media_heights_front`),value:s.mounts.front,options:n.map(e=>({value:e,label:o(`media_mount_${e}`)})),onChange:e=>c({heights_front:e})}),l.heights>=4&&(0,k.jsx)(K,{label:o(`media_heights_rear`),value:s.mounts.rear,options:n.map(e=>({value:e,label:o(`media_mount_${e}`)})),onChange:e=>c({heights_rear:e})})]}),l.subs>0&&(0,k.jsx)(J,{label:o(`media_sub_output`),hint:o(`media_sub_output_hint`),domains:[`switch`,`binary_sensor`,`input_boolean`],value:s.subOutput,onChange:e=>c({sub_output:e})}),(0,k.jsx)(K,{label:o(`media_sofa`),value:s.sofa,options:ye.map(e=>({value:e,label:o(`media_sofa_${e}`)})),onChange:e=>c({sofa:e})}),(0,k.jsx)(G,{label:o(`media_listener`),hint:o(`media_listener_hint`),value:s.listener,onChange:e=>c({listener:e})}),s.listener&&s.sofa!==`none`&&(0,k.jsx)(G,{label:o(`media_listener_sleeps`),hint:o(`media_listener_sleeps_hint`),value:s.sleeps,onChange:e=>c({listener_sleeps:e})}),(0,k.jsx)(J,{label:o(`media_tv_entity`),hint:o(`media_tv_entity_hint`),domains:[`media_player`,`switch`,`binary_sensor`,`remote`],value:s.tvEntity,onChange:e=>c({tv_entity:e})}),(0,k.jsx)(K,{label:o(`media_screen`),value:s.screen,options:be.map(e=>({value:e,label:o(`media_screen_${e}`)})),onChange:e=>c({screen:e})}),s.screen===`image`&&(0,k.jsx)(ut,{label:o(`media_screen_picture`),hint:o(`media_screen_picture_hint`),accept:[`image/*`],value:s.screenImage,onChange:e=>c({screen_image:e})}),s.screen!==`off`&&(0,k.jsxs)(F,{children:[(0,k.jsx)(W,{label:o(`media_screen_scale`),hint:o(`media_screen_scale_hint`),value:s.screenScale,min:30,max:100,unit:`%`,onChange:e=>c({screen_scale:Math.max(30,Math.min(100,e))})}),(0,k.jsx)(K,{label:o(`media_screen_fit`),value:s.screenFit,options:ve.map(e=>({value:e,label:o(`media_screen_fit_${e}`)})),onChange:e=>c({screen_fit:e})})]}),(0,k.jsx)(G,{label:o(`media_walls`),value:s.walls,onChange:e=>c({hide_walls:!e})}),(0,k.jsx)(G,{label:o(`media_room_movable`),hint:o(`media_room_movable_hint`),value:s.roomMovable,onChange:e=>c({room_movable:e})})]})]})},Xt={f1:`intercom_hide_f1`,call_guard:`intercom_hide_call_guard`,wifi:`intercom_hide_wifi`,connection:`intercom_hide_connection`},Zt=({value:e,onChange:t})=>{let n=v(),r=x(e);return(0,k.jsx)(k.Fragment,{children:pe.map(e=>(0,k.jsx)(G,{label:n(Xt[e]),value:r.includes(e),onChange:n=>t(pe.filter(t=>t===e?n:r.includes(t)))},e))})},Qt=({value:e,onChange:t})=>{let[n,r]=(0,O.useState)(()=>Object.keys(e).length?JSON.stringify(e):``),[i,a]=(0,O.useState)(!1),o=v(),s=H(),c=e=>{r(e);try{let n=e.trim()?JSON.parse(e):{};if(n&&typeof n==`object`&&!Array.isArray(n)){a(!1),t(n);return}}catch{}a(!0)};return s?(0,k.jsx)(V,{selector:{text:{}},value:n,label:o(`options_json`),helper:i?o(`json_invalid`):void 0,onChange:e=>c(typeof e==`string`?e:``)}):(0,k.jsxs)(P,{children:[(0,k.jsx)(`span`,{className:`label`,children:o(`options_json`)}),(0,k.jsx)(`input`,{type:`text`,value:n,placeholder:`{"hours": 24, "color": "#03a9f4"}`,onChange:e=>c(e.target.value)}),i&&(0,k.jsx)(`small`,{children:o(`json_invalid`)})]})},$t=({value:e,entry:t,onChange:n})=>{let r=v(),i=Vt(t);return(0,k.jsx)(J,{label:r(`entity`),value:e,domains:t?.domains,integration:t?.pickerIntegration,include:i,onChange:n})},en=({tile:e})=>{let t=v(),n=g(e.entity||void 0),r=b[e.type],i=e.name||n?.attributes.friendly_name||e.entity||(r?t(r.label):e.type);return(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(p,{className:`icon`,icon:e.icon||r?.icon||`mdi:square-rounded-outline`}),(0,k.jsxs)(`span`,{className:`text`,children:[(0,k.jsx)(`span`,{children:i}),(0,k.jsxs)(`span`,{className:`secondary`,children:[r?t(r.label):e.type,` · `,e.w,` × `,e.h]})]})]})},tn=({tiles:t,columns:n,rows:r,onChange:i})=>{let a=v(),o=Bt(),[s,c]=(0,O.useState)(!1),l=(e,n)=>i(B(t,e,{...t[e],...n}));return(0,k.jsxs)(k.Fragment,{children:[t.length===0&&(0,k.jsxs)(Re,{children:[(0,k.jsx)(p,{icon:`mdi:view-grid-plus-outline`}),(0,k.jsx)(`span`,{children:a(`empty_tiles`)})]}),t.map((s,c)=>{let u=b[s.type];return(0,k.jsxs)(Le,{open:!s.entity&&u?.needsEntity!==!1||void 0,children:[(0,k.jsxs)(`summary`,{children:[(0,k.jsx)(en,{tile:s}),(0,k.jsx)(`span`,{onClick:e=>e.preventDefault(),children:(0,k.jsx)(X,{index:c,length:t.length,onMove:e=>i(L(t,c,e)),onRemove:()=>i(t.filter((e,t)=>t!==c)),onDuplicate:()=>i([...t.slice(0,c+1),{...s,id:R()},...t.slice(c+1)])})})]}),(0,k.jsxs)(`div`,{className:`fold-body`,children:[(0,k.jsx)(K,{label:a(`type`),value:s.type,options:[...o.map(e=>({value:e.type,label:a(e.label)})),...o.some(e=>e.type===s.type)?[]:[{value:s.type,label:u?a(u.label):s.type}]],onChange:e=>{let t=b[e]?.size??[1,1];l(c,{type:e,w:Math.min(t[0],n),h:Math.min(t[1],r)})}}),u?.needsEntity!==!1&&(0,k.jsx)($t,{value:s.entity,entry:u,onChange:e=>l(c,{entity:e})}),(0,k.jsxs)(F,{children:[(0,k.jsx)(U,{label:a(`name`),hint:a(`name_hint`),value:s.name,onChange:e=>l(c,{name:e})}),(0,k.jsx)(q,{label:a(`icon`),value:s.icon,onChange:e=>l(c,{icon:e})})]}),(0,k.jsxs)(F,{children:[(0,k.jsx)(W,{label:a(`width`),value:s.w,min:1,max:n,onChange:e=>l(c,{w:Math.max(1,Math.min(n,e))})}),(0,k.jsx)(W,{label:a(`height`),value:s.h,min:1,max:r,onChange:e=>l(c,{h:Math.max(1,Math.min(r,e))})})]}),s.type===`sensor`&&(0,k.jsx)(Qt,{value:s.options,onChange:e=>l(c,{options:e})}),s.type===`entity`&&s.entity.startsWith(`light.`)&&(0,k.jsx)(G,{label:a(`light_hide_presets`),hint:a(`light_hide_presets_hint`),value:s.options.hide_presets===!0,onChange:e=>l(c,{options:{...s.options,hide_presets:e}})}),(s.type===`cover`||s.type===`adaptive_cover`)&&(0,k.jsx)(K,{label:a(`cover_active_when`),hint:a(`cover_active_when_hint`),value:e.includes(s.options.active_when)?String(s.options.active_when):`open`,options:e.map(e=>({value:e,label:a(`cover_active_${e}`)})),onChange:e=>l(c,{options:{...s.options,active_when:e}})}),(s.type===`cover`||s.type===`adaptive_cover`)&&(0,k.jsx)(G,{label:a(`cover_stop_only_moving`),hint:a(`cover_stop_only_moving_hint`),value:s.options.stop_only_moving===!0,onChange:e=>l(c,{options:{...s.options,stop_only_moving:e}})}),(s.type===`cover`||s.type===`adaptive_cover`)&&(0,k.jsx)(it,{label:a(`cover_presets`),hint:a(`cover_presets_hint`),suggestions:[`0`,`25`,`50`,`75`,`100`],value:S(s.options.positions).map(String),onChange:e=>l(c,{options:{...s.options,positions:S(e)}})}),s.type===`better_lighting`&&(0,k.jsx)(Ht,{tile:s,onChange:e=>l(c,{options:e})}),s.type===`media`&&(0,k.jsx)(Yt,{tile:s,onChange:e=>l(c,{options:e})}),s.type===`music_party`&&(0,k.jsx)(G,{label:a(`music_party_hide_when_idle`),hint:a(`music_party_hide_when_idle_hint`),value:s.options.hide_when_idle===!0,onChange:e=>l(c,{options:{...s.options,hide_when_idle:e}})}),s.type===`intercom`&&(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(G,{label:a(`intercom_open_on_ring`),hint:a(`intercom_open_on_ring_hint`),value:s.options.open_on_ring!==!1,onChange:e=>l(c,{options:{...s.options,open_on_ring:e}})}),(0,k.jsx)(G,{label:a(`intercom_hide_picture`),hint:a(`intercom_hide_picture_hint`),value:s.options.hide_picture===!0,onChange:e=>l(c,{options:{...s.options,hide_picture:e}})}),(0,k.jsx)(Zt,{value:s.options.hide,onChange:e=>l(c,{options:{...s.options,hide:e}})})]})]})]},s.id)}),(0,k.jsx)(`div`,{children:(0,k.jsx)(A,{icon:`mdi:plus`,appearance:`filled`,disabled:t.length>=T.tiles,onClick:()=>c(!0),children:a(`add_tile`)})}),(0,k.jsx)(Wt,{open:s,types:o,onClose:()=>c(!1),onPick:e=>{c(!1);let a=b[e]?.size??[1,1];i([...t,{id:R(),type:e,entity:``,name:``,icon:``,w:Math.min(a[0],n),h:Math.min(a[1],r),options:{}}])}})]})},nn=()=>({id:R(),name:``,icon:``,status:[],status_icons:{},columns:2,rows:2,square:!0,tiles:[]}),rn=()=>({id:R(),columns:[75,25],rows:[50,50],sections:[]}),an=e=>({...z(e),id:R(),sections:e.sections.map(e=>({...z(e),id:R(),tiles:e.tiles.map(e=>({...e,id:R()}))}))}),on=e=>{let t=e.split(/[,/ ]+/).filter(Boolean).map(Number);return t.length&&t.length<=3&&t.every(e=>Number.isFinite(e)&&e>0)?t:null},sn=({label:e,hint:t,value:n,onChange:r})=>(0,k.jsx)(U,{label:e,hint:t,value:n.join(`, `),onChange:e=>{let t=on(e);t&&r(t)}}),cn=({draft:e,update:t,open:n})=>{let r=v(),i=e.pages,a=n=>t({...e,pages:n});return(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(Z,{title:r(`tab_pages`),lead:r(`lead_pages`)}),(0,k.jsx)(Ie,{children:i.map((e,t)=>(0,k.jsxs)(`li`,{children:[(0,k.jsxs)(`button`,{type:`button`,className:`open`,onClick:()=>n({kind:`page`,page:t}),children:[(0,k.jsx)(p,{className:`icon`,icon:`mdi:book-open-page-variant-outline`}),(0,k.jsxs)(`span`,{className:`text`,children:[(0,k.jsx)(`span`,{children:r(`page_n`,{n:t+1})}),(0,k.jsx)(`span`,{className:`secondary`,children:e.sections.map(e=>e.name).filter(Boolean).join(` · `)||r(`no_sections`)})]})]}),(0,k.jsx)(X,{index:t,length:i.length,onMove:e=>a(L(i,t,e)),onDuplicate:i.length<T.pages?()=>a([...i.slice(0,t+1),an(e),...i.slice(t+1)]):void 0,onRemove:()=>i.length>1&&a(i.filter((e,n)=>n!==t))})]},e.id))}),(0,k.jsx)(`div`,{children:(0,k.jsx)(A,{icon:`mdi:plus`,appearance:`filled`,disabled:i.length>=T.pages,onClick:()=>{a([...i,rn()]),n({kind:`page`,page:i.length})},children:r(`add_page`)})})]})},ln=({draft:e,update:t,open:n,page:r})=>{let i=v(),a=e.pages[r],o=n=>t({...e,pages:B(e.pages,r,{...a,...n})}),s=a.columns.length*a.rows.length;return(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(Z,{title:i(`page_n`,{n:r+1}),lead:i(`lead_page`)}),(0,k.jsxs)(N,{children:[(0,k.jsx)(`h3`,{children:i(`layout`)}),(0,k.jsxs)(F,{children:[(0,k.jsx)(sn,{label:i(`column_split`),hint:i(`split_hint`),value:a.columns,onChange:e=>o({columns:e})}),(0,k.jsx)(sn,{label:i(`row_split`),hint:i(`split_hint`),value:a.rows,onChange:e=>o({rows:e})})]})]}),(0,k.jsxs)(N,{children:[(0,k.jsx)(`h3`,{children:i(`sections`)}),(0,k.jsx)(`p`,{children:i(`sections_hint`,{cells:s})}),(0,k.jsx)(Ie,{children:Array.from({length:s},(e,t)=>{let s=a.sections[t];return s?(0,k.jsxs)(`li`,{children:[(0,k.jsxs)(`button`,{type:`button`,className:`open`,onClick:()=>n({kind:`section`,page:r,section:t}),children:[(0,k.jsx)(p,{className:`icon`,icon:s.icon||`mdi:view-grid-outline`}),(0,k.jsxs)(`span`,{className:`text`,children:[(0,k.jsx)(`span`,{children:s.name||i(`section_n`,{n:t+1})}),(0,k.jsxs)(`span`,{className:`secondary`,children:[i(`tiles_count`,{count:s.tiles.length}),` · `,s.columns,` × `,s.rows]})]})]}),(0,k.jsx)(X,{index:t,length:a.sections.length,onMove:e=>o({sections:L(a.sections,t,e)}),onRemove:()=>o({sections:a.sections.filter((e,n)=>n!==t)})})]},s.id):(0,k.jsx)(`li`,{children:(0,k.jsxs)(`button`,{type:`button`,className:`open`,onClick:()=>{let e=[...a.sections];for(;e.length<=t;)e.push(nn());o({sections:e}),n({kind:`section`,page:r,section:t})},children:[(0,k.jsx)(p,{className:`icon`,icon:`mdi:plus-box-outline`}),(0,k.jsxs)(`span`,{className:`text`,children:[(0,k.jsx)(`span`,{children:i(`add_section`)}),(0,k.jsx)(`span`,{className:`secondary`,children:i(`cell_n`,{n:t+1})})]})]})},`empty-${t}`)})})]})]})},un=({draft:e,update:t,page:n,section:r})=>{let i=v(),a=e.pages[n],o=a.sections[r],s=i=>t({...e,pages:B(e.pages,n,{...a,sections:B(a.sections,r,{...o,...i})})});return(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(Z,{title:o.name||i(`section_n`,{n:r+1}),lead:i(`lead_section`)}),(0,k.jsxs)(N,{children:[(0,k.jsx)(`h3`,{children:i(`section_header`)}),(0,k.jsxs)(F,{children:[(0,k.jsx)(U,{label:i(`name`),value:o.name,onChange:e=>s({name:e})}),(0,k.jsx)(q,{label:i(`icon`),value:o.icon,onChange:e=>s({icon:e})})]}),(0,k.jsx)(P,{as:`div`,children:(0,k.jsx)(`span`,{className:`label`,children:i(`status_entities`)})}),(0,k.jsx)(Q,{items:o.status.map((e,t)=>({id:`status-${t}`,entity:e,name:``,icon:o.status_icons?.[e]??``})),max:T.sectionStatus,domains:[`sensor`,`binary_sensor`],addLabel:i(`add_status`),named:!1,onChange:e=>s({status:e.map(e=>e.entity),status_icons:Object.fromEntries(e.filter(e=>e.entity&&e.icon).map(e=>[e.entity,e.icon]))})})]}),(0,k.jsxs)(N,{children:[(0,k.jsx)(`h3`,{children:i(`grid`)}),(0,k.jsxs)(F,{children:[(0,k.jsx)(W,{label:i(`columns`),value:o.columns,min:1,max:T.sectionCells,onChange:e=>s({columns:e})}),(0,k.jsx)(W,{label:i(`rows`),value:o.rows,min:1,max:T.sectionCells,onChange:e=>s({rows:e})})]}),(0,k.jsx)(G,{label:i(`square_cells`),hint:i(`square_cells_hint`),value:o.square,onChange:e=>s({square:e})})]}),(0,k.jsxs)(N,{children:[(0,k.jsx)(`h3`,{children:i(`tiles`)}),(0,k.jsx)(tn,{tiles:o.tiles,columns:o.columns,rows:o.rows,onChange:e=>s({tiles:e})})]})]})},dn=({draft:e,update:t,open:n})=>{let r=v(),i=e.buttons,a=n=>t({...e,buttons:n});return(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(Z,{title:r(`tab_buttons`),lead:r(`lead_buttons`)}),i.length>0&&(0,k.jsx)(Ie,{children:i.map((e,t)=>(0,k.jsxs)(`li`,{children:[(0,k.jsxs)(`button`,{type:`button`,className:`open`,onClick:()=>n({kind:`button`,button:t}),children:[(0,k.jsx)(p,{className:`icon`,icon:e.icon||`mdi:gesture-tap`}),(0,k.jsxs)(`span`,{className:`text`,children:[(0,k.jsx)(`span`,{children:e.name||r(`button_n`,{n:t+1})}),(0,k.jsx)(`span`,{className:`secondary`,children:e.opens===`intercom`?r(`button_opens_intercom`):e.opens===`music_assistant`?r(`button_opens_music`):r(`tiles_count`,{count:e.tiles.length})})]})]}),(0,k.jsx)(X,{index:t,length:i.length,onMove:e=>a(L(i,t,e)),onRemove:()=>a(i.filter((e,n)=>n!==t))})]},e.id))}),(0,k.jsx)(`div`,{children:(0,k.jsxs)(A,{icon:`mdi:plus`,appearance:`filled`,disabled:i.length>=T.buttons,onClick:()=>{a([...i,{id:R(),name:``,icon:`mdi:gesture-tap`,columns:4,tiles:[]}]),n({kind:`button`,button:i.length})},children:[r(`add_button`),` (`,i.length,`/`,T.buttons,`)`]})})]})},fn=({draft:e,update:t,button:n})=>{let r=v(),i=e.buttons[n],a=r=>t({...e,buttons:B(e.buttons,n,{...i,...r})}),o=Bt(),s=o.some(e=>e.type===`intercom`),c=o.some(e=>e.type===`music_assistant`),l=i.opens===`intercom`,u=i.opens===`music_assistant`,d=i.opens??`tiles`;return(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(Z,{title:i.name||r(`button_n`,{n:n+1}),lead:r(`lead_button`)}),(0,k.jsxs)(N,{children:[(0,k.jsxs)(F,{children:[(0,k.jsx)(U,{label:r(`name`),value:i.name,onChange:e=>a({name:e})}),(0,k.jsx)(q,{label:r(`icon`),value:i.icon,onChange:e=>a({icon:e})})]}),(s||l||c||u)&&(0,k.jsx)(K,{label:r(`button_opens`),value:d,options:[{value:`tiles`,label:r(`button_opens_tiles`)},...s||l?[{value:`intercom`,label:r(`button_opens_intercom`)}]:[],...c||u?[{value:`music_assistant`,label:r(`button_opens_music`)}]:[]],onChange:e=>a(e===`intercom`||e===`music_assistant`?{opens:e,entity:(i.opens===e?i.entity:``)||i.tiles.find(t=>t.type===(e===`intercom`?`intercom`:`music_assistant`))?.entity||``}:{opens:`tiles`})}),u?(0,k.jsx)(J,{label:r(`button_music`),hint:r(`button_music_hint`),value:i.entity??``,domains:[`media_player`],integration:ce,onChange:e=>a({entity:e})}):l?(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(J,{label:r(`button_intercom`),hint:r(`button_intercom_hint`),value:i.entity??``,domains:[`camera`],integration:he,onChange:e=>a({entity:e})}),(0,k.jsx)(G,{label:r(`intercom_open_on_ring`),hint:r(`intercom_open_on_ring_hint`),value:i.open_on_ring!==!1,onChange:e=>a({open_on_ring:e})}),(0,k.jsx)(Zt,{value:i.intercom_hide,onChange:e=>a({intercom_hide:e})})]}):(0,k.jsx)(W,{label:r(`columns`),hint:r(`button_columns_hint`),value:i.columns,min:1,max:T.sectionCells,onChange:e=>a({columns:e})})]}),!l&&!u&&(0,k.jsxs)(N,{children:[(0,k.jsx)(`h3`,{children:r(`tiles`)}),(0,k.jsx)(tn,{tiles:i.tiles,columns:i.columns,rows:T.sectionCells,onChange:e=>a({tiles:e})})]})]})},$=[{id:`tab-10`,label:`10″ tablet · 1280×800`,width:1280,height:800},{id:`tab-11`,label:`11″ tablet · 1194×834`,width:1194,height:834},{id:`tab-12`,label:`12″ tablet · 1366×1024`,width:1366,height:1024},{id:`fhd`,label:`Full HD · 1920×1080`,width:1920,height:1080},{id:`small`,label:`7″ panel · 1024×600`,width:1024,height:600}],pn=({view:e,dashboards:t,...n})=>{switch(e.kind){case`general`:return(0,k.jsx)(Tt,{...n});case`sidebar`:return(0,k.jsx)(It,{...n,part:e.part});case`pages`:return(0,k.jsx)(cn,{...n});case`page`:return(0,k.jsx)(ln,{...n,page:e.page});case`section`:return(0,k.jsx)(un,{...n,page:e.page,section:e.section});case`buttons`:return(0,k.jsx)(dn,{...n});case`button`:return(0,k.jsx)(fn,{...n,button:e.button});case`users`:return(0,k.jsx)(gt,{dashboards:t});case`json`:return(0,k.jsx)(zt,{...n},n.draft.id)}},mn=()=>{let e=v(),t=s(),{narrow:n}=me(),[r,i]=(0,O.useState)(null),[a,o]=(0,O.useState)(null),[c,l]=(0,O.useState)(!1),[u,d]=(0,O.useState)(``),[ee,te]=(0,O.useState)({kind:`general`}),[f,m]=(0,O.useState)(()=>new Set),[ne,h]=(0,O.useState)(!1),[g,_]=(0,O.useState)(!1),[re,ie]=(0,O.useState)(!1),[y,ae]=(0,O.useState)(!1),[oe,se]=(0,O.useState)($[0].id),[b,ce]=(0,O.useState)(!1),le=$.find(e=>e.id===oe)??$[0],x=(0,O.useCallback)((e,t)=>{o(z(e.dashboards[t]??e.dashboards.default)),l(!1)},[]);(0,O.useEffect)(()=>{t?.sendMessagePromise({type:`better_wall_dashboard/document`}).then(e=>{i(e),x(e,`default`)}).catch(e=>d(String(e?.message??e)))},[t,x]),(0,O.useEffect)(()=>{if(!c)return;let e=e=>e.preventDefault();return window.addEventListener(`beforeunload`,e),()=>window.removeEventListener(`beforeunload`,e)},[c]);let ue=(0,O.useCallback)(e=>{o(e),l(!0),d(``)},[]),S=(0,O.useCallback)((e,t)=>{te(e),m(n=>new Set([...n,...Te(e),...t?[t]:[]])),h(!1),_(!1),ae(!1)},[]),de=(0,O.useCallback)(e=>{m(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n})},[]),{confirm:fe,dialog:pe}=xt(),C=async()=>!c||fe({title:e(`discard_title`),text:e(`discard_text`),confirm:e(`discard`),danger:!0}),he=async()=>{if(t&&a){d(e(`saving`));try{let n=await t.sendMessagePromise({type:`better_wall_dashboard/save_dashboard`,dashboard:a});i(e=>e&&{...e,dashboards:{...e.dashboards,[n.dashboard.id]:n.dashboard}}),o(z(n.dashboard)),l(!1),d(e(`saved`))}catch(e){d(String(e?.message??e))}}},w=async()=>{r&&a&&await C()&&(r.dashboards[a.id]?x(r,a.id):x(r,`default`),d(``))},ge=async e=>{r&&await C()&&(x(r,e),S({kind:`general`}))},T=async t=>{if(_(!1),!r||!await C())return;let n=z(t??r.dashboards.default);o({...n,id:R(),name:t?`${t.name} (2)`:e(`new_dashboard`)}),l(!0),S({kind:`general`})},E=async()=>{if(_(!1),!t||!a)return;let n=e=>wt(e)||d(e);try{let r=await t.sendMessagePromise({type:`better_wall_dashboard/reload_tablets`,dashboard_id:a.id});n(e(`tablets_reloaded`,{count:r.reached}))}catch(e){n(String(e?.message??e))}},_e=async()=>{if(_(!1),!t||!a||!r||a.id==="default"||!await fe({title:e(`delete_title`,{name:a.name}),text:e(`confirm_delete`,{name:a.name}),confirm:e(`delete`),danger:!0}))return;r.dashboards[a.id]&&await t.sendMessagePromise({type:`better_wall_dashboard/delete_dashboard`,dashboard_id:a.id});let n={...r.dashboards};delete n[a.id];let o={...r,dashboards:n};i(o),x(o,`default`),S({kind:`general`})},ve=(0,O.useMemo)(()=>Object.values(r?.dashboards??{}),[r]),ye=(0,O.useMemo)(()=>{let e=Object.values(r?.dashboards??{}).map(e=>({id:e.id,name:e.name}));return a&&!e.some(e=>e.id===a.id)&&e.push({id:a.id,name:a.name}),e.map(e=>e.id===a?.id?{...e,name:a.name}:e)},[r,a]);if(!a)return(0,k.jsxs)(Oe,{children:[(0,k.jsx)(ke,{"data-narrow":n,children:(0,k.jsx)(`span`,{className:`app-title`,children:e(`editor_title`)})}),(0,k.jsx)(`p`,{style:{padding:24},children:u||e(`loading`)})]});let D=we(ee,a),be=De(D,{label:t=>e(t),page:t=>e(`page_n`,{n:t+1}),section:(t,n)=>a.pages[t]?.sections[n]?.name||e(`section_n`,{n:n+1}),button:t=>a.buttons[t]?.name||e(`button_n`,{n:t+1})}),Se=D.kind===`page`||D.kind===`section`?D.page:void 0,Ce=D.kind!==`users`;return(0,k.jsx)(ft,{children:(0,k.jsxs)(Oe,{children:[(0,k.jsxs)(ke,{"data-narrow":n,children:[(0,k.jsx)(M,{type:`button`,className:`only-narrow`,"aria-label":e(`menu`),onClick:e=>xe(e.currentTarget),children:(0,k.jsx)(p,{icon:`mdi:menu`})}),(0,k.jsx)(M,{type:`button`,className:`only-drawer`,"aria-label":e(`editor_menu`),onClick:()=>h(!0),children:(0,k.jsx)(p,{icon:`mdi:format-list-bulleted`})}),(0,k.jsxs)(`div`,{className:`titles`,children:[(0,k.jsx)(`span`,{className:`app-title`,children:e(`editor_title`)}),(0,k.jsxs)(`nav`,{"aria-label":e(`editor_menu`),children:[(0,k.jsx)(`button`,{type:`button`,onClick:()=>S({kind:`general`}),children:a.name}),be.map((e,t)=>(0,k.jsxs)(`span`,{children:[`› `,e.view?(0,k.jsx)(`button`,{type:`button`,onClick:()=>S(e.view),children:e.label}):e.label]},t))]})]}),(0,k.jsx)(`span`,{className:`spacer`}),(0,k.jsx)(M,{type:`button`,className:`only-no-preview`,"aria-pressed":y,"aria-label":e(`preview`),"data-tip":e(`preview`),onClick:()=>ae(e=>!e),children:(0,k.jsx)(p,{icon:y?`mdi:form-select`:`mdi:tablet-dashboard`})}),(0,k.jsxs)(Ae,{children:[(0,k.jsx)(M,{type:`button`,"aria-label":e(`more`),"aria-expanded":g,onClick:()=>_(e=>!e),children:(0,k.jsx)(p,{icon:`mdi:dots-vertical`})}),g&&(0,k.jsxs)(`div`,{className:`menu`,role:`menu`,children:[(0,k.jsxs)(`button`,{type:`button`,role:`menuitem`,onClick:()=>void T(),children:[(0,k.jsx)(p,{icon:`mdi:plus`}),` `,e(`new_dashboard`)]}),(0,k.jsxs)(`button`,{type:`button`,role:`menuitem`,onClick:()=>void T(a),children:[(0,k.jsx)(p,{icon:`mdi:content-copy`}),` `,e(`duplicate`)]}),(0,k.jsxs)(`button`,{type:`button`,role:`menuitem`,onClick:()=>void E(),children:[(0,k.jsx)(p,{icon:`mdi:tablet-cellphone`}),` `,e(`reload_tablets`)]}),(0,k.jsxs)(`button`,{type:`button`,role:`menuitem`,onClick:()=>S({kind:`json`}),children:[(0,k.jsx)(p,{icon:`mdi:code-json`}),` `,e(`edit_json`)]}),(0,k.jsxs)(`button`,{type:`button`,role:`menuitem`,className:`danger`,disabled:a.id==="default",onClick:()=>void _e(),children:[(0,k.jsx)(p,{icon:`mdi:delete-outline`}),` `,e(`delete_dashboard`)]}),(0,k.jsx)(`hr`,{}),(0,k.jsxs)(`button`,{type:`button`,role:`menuitem`,onClick:()=>{_(!1),ie(!0)},children:[(0,k.jsx)(p,{icon:`mdi:information-outline`}),` `,e(`about`)]})]})]})]}),(0,k.jsxs)(je,{children:[(0,k.jsx)(Pe,{$open:ne,onClick:()=>h(!1)}),(0,k.jsx)(Ve,{dashboards:ye,draft:a,view:D,expanded:f,open:ne,onToggle:de,onOpen:S,onSwitch:e=>void ge(e),onNewDashboard:()=>void T()}),(0,k.jsxs)(Fe,{$hidden:y,children:[(0,k.jsx)(`div`,{className:`screen-body`,children:(0,k.jsx)(St.Provider,{value:ve,children:(0,k.jsx)(pn,{view:D,dashboards:ye,draft:a,update:ue,open:S})})}),Ce&&(0,k.jsxs)(`div`,{className:`screen-foot`,children:[(0,k.jsx)(`span`,{className:`status`,children:c?e(`unsaved`):u}),(0,k.jsxs)(`span`,{className:`end`,children:[(0,k.jsx)(A,{appearance:`plain`,disabled:!c,onClick:()=>void w(),children:e(`discard`)}),(0,k.jsx)(A,{appearance:`accent`,icon:`mdi:content-save-outline`,disabled:!c,onClick:he,children:e(`save`)})]})]})]}),(0,k.jsxs)(ze,{$shown:y,children:[(0,k.jsxs)(`div`,{className:`preview-bar`,children:[(0,k.jsx)(`h2`,{children:e(`preview`)}),(0,k.jsx)(K,{label:e(`device`),value:oe,options:$.map(e=>({value:e.id,label:e.label})),onChange:se}),(0,k.jsx)(M,{type:`button`,style:{color:`var(--secondary-text-color)`},"aria-label":e(b?`landscape`:`portrait`),"data-tip":e(b?`landscape`:`portrait`),onClick:()=>ce(e=>!e),children:(0,k.jsx)(p,{icon:b?`mdi:phone-rotate-landscape`:`mdi:phone-rotate-portrait`})})]}),(0,k.jsx)(`div`,{className:`stage`,children:(0,k.jsx)(We,{dashboard:a,device:le,portrait:b,page:Se})})]})]}),(0,k.jsx)(yt,{open:re,onClose:()=>ie(!1)}),pe]})})};export{mn as default};