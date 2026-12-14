var z=globalThis,j=z.ShadowRoot&&(z.ShadyCSS===void 0||z.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,V=Symbol(),se=new WeakMap,S=class{constructor(t,e,i){if(this._$cssResult$=!0,i!==V)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o,e=this.t;if(j&&t===void 0){let i=e!==void 0&&e.length===1;i&&(t=se.get(e)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),i&&se.set(e,t))}return t}toString(){return this.cssText}},re=a=>new S(typeof a=="string"?a:a+"",void 0,V),f=(a,...t)=>{let e=a.length===1?a[0]:t.reduce((i,s,r)=>i+(n=>{if(n._$cssResult$===!0)return n.cssText;if(typeof n=="number")return n;throw Error("Value passed to 'css' function must be a 'css' function result: "+n+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+a[r+1],a[0]);return new S(e,a,V)},ae=(a,t)=>{if(j)a.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of t){let i=document.createElement("style"),s=z.litNonce;s!==void 0&&i.setAttribute("nonce",s),i.textContent=e.cssText,a.appendChild(i)}},F=j?a=>a:a=>a instanceof CSSStyleSheet?(t=>{let e="";for(let i of t.cssRules)e+=i.cssText;return re(e)})(a):a;var{is:we,defineProperty:Ee,getOwnPropertyDescriptor:ke,getOwnPropertyNames:Ae,getOwnPropertySymbols:Se,getPrototypeOf:Ce}=Object,B=globalThis,ne=B.trustedTypes,He=ne?ne.emptyScript:"",De=B.reactiveElementPolyfillSupport,C=(a,t)=>a,W={toAttribute(a,t){switch(t){case Boolean:a=a?He:null;break;case Object:case Array:a=a==null?a:JSON.stringify(a)}return a},fromAttribute(a,t){let e=a;switch(t){case Boolean:e=a!==null;break;case Number:e=a===null?null:Number(a);break;case Object:case Array:try{e=JSON.parse(a)}catch{e=null}}return e}},le=(a,t)=>!we(a,t),oe={attribute:!0,type:String,converter:W,reflect:!1,useDefault:!1,hasChanged:le};Symbol.metadata??=Symbol("metadata"),B.litPropertyMetadata??=new WeakMap;var b=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=oe){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){let i=Symbol(),s=this.getPropertyDescriptor(t,i,e);s!==void 0&&Ee(this.prototype,t,s)}}static getPropertyDescriptor(t,e,i){let{get:s,set:r}=ke(this.prototype,t)??{get(){return this[e]},set(n){this[e]=n}};return{get:s,set(n){let d=s?.call(this);r?.call(this,n),this.requestUpdate(t,d,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??oe}static _$Ei(){if(this.hasOwnProperty(C("elementProperties")))return;let t=Ce(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(C("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(C("properties"))){let e=this.properties,i=[...Ae(e),...Se(e)];for(let s of i)this.createProperty(s,e[s])}let t=this[Symbol.metadata];if(t!==null){let e=litPropertyMetadata.get(t);if(e!==void 0)for(let[i,s]of e)this.elementProperties.set(i,s)}this._$Eh=new Map;for(let[e,i]of this.elementProperties){let s=this._$Eu(e,i);s!==void 0&&this._$Eh.set(s,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let e=[];if(Array.isArray(t)){let i=new Set(t.flat(1/0).reverse());for(let s of i)e.unshift(F(s))}else t!==void 0&&e.push(F(t));return e}static _$Eu(t,e){let i=e.attribute;return i===!1?void 0:typeof i=="string"?i:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,e=this.constructor.elementProperties;for(let i of e.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return ae(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,i){this._$AK(t,i)}_$ET(t,e){let i=this.constructor.elementProperties.get(t),s=this.constructor._$Eu(t,i);if(s!==void 0&&i.reflect===!0){let r=(i.converter?.toAttribute!==void 0?i.converter:W).toAttribute(e,i.type);this._$Em=t,r==null?this.removeAttribute(s):this.setAttribute(s,r),this._$Em=null}}_$AK(t,e){let i=this.constructor,s=i._$Eh.get(t);if(s!==void 0&&this._$Em!==s){let r=i.getPropertyOptions(s),n=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:W;this._$Em=s;let d=n.fromAttribute(e,r.type);this[s]=d??this._$Ej?.get(s)??d,this._$Em=null}}requestUpdate(t,e,i,s=!1,r){if(t!==void 0){let n=this.constructor;if(s===!1&&(r=this[t]),i??=n.getPropertyOptions(t),!((i.hasChanged??le)(r,e)||i.useDefault&&i.reflect&&r===this._$Ej?.get(t)&&!this.hasAttribute(n._$Eu(t,i))))return;this.C(t,e,i)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,e,{useDefault:i,reflect:s,wrapped:r},n){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,n??e??this[t]),r!==!0||n!==void 0)||(this._$AL.has(t)||(this.hasUpdated||i||(e=void 0),this._$AL.set(t,e)),s===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[s,r]of this._$Ep)this[s]=r;this._$Ep=void 0}let i=this.constructor.elementProperties;if(i.size>0)for(let[s,r]of i){let{wrapped:n}=r,d=this[s];n!==!0||this._$AL.has(s)||d===void 0||this.C(s,void 0,r,d)}}let t=!1,e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(i=>i.hostUpdate?.()),this.update(e)):this._$EM()}catch(i){throw t=!1,this._$EM(),i}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(t){}firstUpdated(t){}};b.elementStyles=[],b.shadowRootOptions={mode:"open"},b[C("elementProperties")]=new Map,b[C("finalized")]=new Map,De?.({ReactiveElement:b}),(B.reactiveElementVersions??=[]).push("2.1.2");var Q=globalThis,ce=a=>a,q=Q.trustedTypes,de=q?q.createPolicy("lit-html",{createHTML:a=>a}):void 0,fe="$lit$",y=`lit$${Math.random().toFixed(9).slice(2)}$`,be="?"+y,Te=`<${be}>`,_=document,D=()=>_.createComment(""),T=a=>a===null||typeof a!="object"&&typeof a!="function",ee=Array.isArray,Pe=a=>ee(a)||typeof a?.[Symbol.iterator]=="function",K=`[ 	
\f\r]`,H=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,pe=/-->/g,he=/>/g,$=RegExp(`>|${K}(?:([^\\s"'>=/]+)(${K}*=${K}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),ue=/'/g,ge=/"/g,ve=/^(?:script|style|textarea|title)$/i,te=a=>(t,...e)=>({_$litType$:a,strings:t,values:e}),o=te(1),Ye=te(2),Je=te(3),w=Symbol.for("lit-noChange"),l=Symbol.for("lit-nothing"),me=new WeakMap,x=_.createTreeWalker(_,129);function ye(a,t){if(!ee(a)||!a.hasOwnProperty("raw"))throw Error("invalid template strings array");return de!==void 0?de.createHTML(t):t}var Me=(a,t)=>{let e=a.length-1,i=[],s,r=t===2?"<svg>":t===3?"<math>":"",n=H;for(let d=0;d<e;d++){let c=a[d],p,u,h=-1,m=0;for(;m<c.length&&(n.lastIndex=m,u=n.exec(c),u!==null);)m=n.lastIndex,n===H?u[1]==="!--"?n=pe:u[1]!==void 0?n=he:u[2]!==void 0?(ve.test(u[2])&&(s=RegExp("</"+u[2],"g")),n=$):u[3]!==void 0&&(n=$):n===$?u[0]===">"?(n=s??H,h=-1):u[1]===void 0?h=-2:(h=n.lastIndex-u[2].length,p=u[1],n=u[3]===void 0?$:u[3]==='"'?ge:ue):n===ge||n===ue?n=$:n===pe||n===he?n=H:(n=$,s=void 0);let v=n===$&&a[d+1].startsWith("/>")?" ":"";r+=n===H?c+Te:h>=0?(i.push(p),c.slice(0,h)+fe+c.slice(h)+y+v):c+y+(h===-2?d:v)}return[ye(a,r+(a[e]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),i]},P=class a{constructor({strings:t,_$litType$:e},i){let s;this.parts=[];let r=0,n=0,d=t.length-1,c=this.parts,[p,u]=Me(t,e);if(this.el=a.createElement(p,i),x.currentNode=this.el.content,e===2||e===3){let h=this.el.content.firstChild;h.replaceWith(...h.childNodes)}for(;(s=x.nextNode())!==null&&c.length<d;){if(s.nodeType===1){if(s.hasAttributes())for(let h of s.getAttributeNames())if(h.endsWith(fe)){let m=u[n++],v=s.getAttribute(h).split(y),R=/([.?@])?(.*)/.exec(m);c.push({type:1,index:r,name:R[2],strings:v,ctor:R[1]==="."?X:R[1]==="?"?Y:R[1]==="@"?J:A}),s.removeAttribute(h)}else h.startsWith(y)&&(c.push({type:6,index:r}),s.removeAttribute(h));if(ve.test(s.tagName)){let h=s.textContent.split(y),m=h.length-1;if(m>0){s.textContent=q?q.emptyScript:"";for(let v=0;v<m;v++)s.append(h[v],D()),x.nextNode(),c.push({type:2,index:++r});s.append(h[m],D())}}}else if(s.nodeType===8)if(s.data===be)c.push({type:2,index:r});else{let h=-1;for(;(h=s.data.indexOf(y,h+1))!==-1;)c.push({type:7,index:r}),h+=y.length-1}r++}}static createElement(t,e){let i=_.createElement("template");return i.innerHTML=t,i}};function k(a,t,e=a,i){if(t===w)return t;let s=i!==void 0?e._$Co?.[i]:e._$Cl,r=T(t)?void 0:t._$litDirective$;return s?.constructor!==r&&(s?._$AO?.(!1),r===void 0?s=void 0:(s=new r(a),s._$AT(a,e,i)),i!==void 0?(e._$Co??=[])[i]=s:e._$Cl=s),s!==void 0&&(t=k(a,s._$AS(a,t.values),s,i)),t}var G=class{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:e},parts:i}=this._$AD,s=(t?.creationScope??_).importNode(e,!0);x.currentNode=s;let r=x.nextNode(),n=0,d=0,c=i[0];for(;c!==void 0;){if(n===c.index){let p;c.type===2?p=new M(r,r.nextSibling,this,t):c.type===1?p=new c.ctor(r,c.name,c.strings,this,t):c.type===6&&(p=new Z(r,this,t)),this._$AV.push(p),c=i[++d]}n!==c?.index&&(r=x.nextNode(),n++)}return x.currentNode=_,s}p(t){let e=0;for(let i of this._$AV)i!==void 0&&(i.strings!==void 0?(i._$AI(t,i,e),e+=i.strings.length-2):i._$AI(t[e])),e++}},M=class a{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,i,s){this.type=2,this._$AH=l,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=i,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,e=this._$AM;return e!==void 0&&t?.nodeType===11&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=k(this,t,e),T(t)?t===l||t==null||t===""?(this._$AH!==l&&this._$AR(),this._$AH=l):t!==this._$AH&&t!==w&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):Pe(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==l&&T(this._$AH)?this._$AA.nextSibling.data=t:this.T(_.createTextNode(t)),this._$AH=t}$(t){let{values:e,_$litType$:i}=t,s=typeof i=="number"?this._$AC(t):(i.el===void 0&&(i.el=P.createElement(ye(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===s)this._$AH.p(e);else{let r=new G(s,this),n=r.u(this.options);r.p(e),this.T(n),this._$AH=r}}_$AC(t){let e=me.get(t.strings);return e===void 0&&me.set(t.strings,e=new P(t)),e}k(t){ee(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,i,s=0;for(let r of t)s===e.length?e.push(i=new a(this.O(D()),this.O(D()),this,this.options)):i=e[s],i._$AI(r),s++;s<e.length&&(this._$AR(i&&i._$AB.nextSibling,s),e.length=s)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){let i=ce(t).nextSibling;ce(t).remove(),t=i}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},A=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,i,s,r){this.type=1,this._$AH=l,this._$AN=void 0,this.element=t,this.name=e,this._$AM=s,this.options=r,i.length>2||i[0]!==""||i[1]!==""?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=l}_$AI(t,e=this,i,s){let r=this.strings,n=!1;if(r===void 0)t=k(this,t,e,0),n=!T(t)||t!==this._$AH&&t!==w,n&&(this._$AH=t);else{let d=t,c,p;for(t=r[0],c=0;c<r.length-1;c++)p=k(this,d[i+c],e,c),p===w&&(p=this._$AH[c]),n||=!T(p)||p!==this._$AH[c],p===l?t=l:t!==l&&(t+=(p??"")+r[c+1]),this._$AH[c]=p}n&&!s&&this.j(t)}j(t){t===l?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},X=class extends A{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===l?void 0:t}},Y=class extends A{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==l)}},J=class extends A{constructor(t,e,i,s,r){super(t,e,i,s,r),this.type=5}_$AI(t,e=this){if((t=k(this,t,e,0)??l)===w)return;let i=this._$AH,s=t===l&&i!==l||t.capture!==i.capture||t.once!==i.once||t.passive!==i.passive,r=t!==l&&(i===l||s);s&&this.element.removeEventListener(this.name,this,i),r&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},Z=class{constructor(t,e,i){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(t){k(this,t)}};var Le=Q.litHtmlPolyfillSupport;Le?.(P,M),(Q.litHtmlVersions??=[]).push("3.3.3");var $e=(a,t,e)=>{let i=e?.renderBefore??t,s=i._$litPart$;if(s===void 0){let r=e?.renderBefore??null;i._$litPart$=s=new M(t.insertBefore(D(),r),r,void 0,e??{})}return s._$AI(a),s};var ie=globalThis,g=class extends b{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=$e(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return w}};g._$litElement$=!0,g.finalized=!0,ie.litElementHydrateSupport?.({LitElement:g});var Ne=ie.litElementPolyfillSupport;Ne?.({LitElement:g});(ie.litElementVersions??=[]).push("4.2.2");var E=240,Ie=34,L=class extends g{constructor(){super(),this.apps=[],this.selected=0,this.scale=1.5}toDevice(t){let e=this.renderRoot.querySelector(".screen").getBoundingClientRect();return[(t.clientX-e.left)/this.scale-E/2,(t.clientY-e.top)/this.scale-E/2]}down(t,e){t.currentTarget.setPointerCapture(t.pointerId);let i=this.toDevice(t);this.drag={index:e,pointer:t.pointerId,start:i,at:i,moved:!1}}move(t){let e=this.drag;if(!e||t.pointerId!==e.pointer||!this.layout)return;let i=this.toDevice(t),s=e.moved||Math.hypot(i[0]-e.start[0],i[1]-e.start[1])>6,r=e.index;if(s){let n=this.layout.points.map(([c,p])=>Math.hypot(i[0]-c,i[1]-p)),d=n.indexOf(Math.min(...n));d!==r&&(this.dispatchEvent(new CustomEvent("reorder",{detail:{from:r,to:d}})),r=d)}this.drag={...e,index:r,at:i,moved:s}}up(t){let e=this.drag;!e||t.pointerId!==e.pointer||(this.drag=void 0,e.moved||this.dispatchEvent(new CustomEvent("select",{detail:e.index})))}render(){let t=this.scale,e=this.layout,i=this.apps[this.selected]?.label||"";return o`
      <div class="screen" style="width:${E*t}px;height:${E*t}px">
        ${e?this.apps.map((s,r)=>{let n=this.drag?.moved&&this.drag.index===r,[d,c]=n?this.drag.at:e.points[r],p=e.size*t;return o`<div
                class="icon ${r===this.selected?"on":""} ${n?"dragging":""}"
                style="width:${p}px;height:${p}px;left:${(E/2+d)*t-p/2}px;top:${(E/2+c)*t-p/2}px;background:${s.colour};border-width:${r===this.selected?4*t:0}px;--mdc-icon-size:${Ie*t}px"
                @pointerdown=${u=>this.down(u,r)}
                @pointermove=${this.move}
                @pointerup=${this.up}
                @pointercancel=${this.up}
                title=${s.label||s.entity}
              >
                <ha-icon .icon=${s.icon}></ha-icon>
              </div>`}):l}
        <div class="label" style="top:${(E/2+(e?.label_y??28))*t}px;font-size:${22*t}px">
          ${this.namesInCapitals?i.toUpperCase():i}
        </div>
        ${this.apps.length?l:o`<div class="empty">Add an entity to start</div>`}
      </div>
    `}};L.properties={apps:{attribute:!1},layout:{attribute:!1},selected:{type:Number},scale:{type:Number},drag:{state:!0}},L.styles=f`
    .screen {
      position: relative;
      border-radius: 50%;
      background: #000;
      box-shadow:
        0 0 0 10px #2b2b2b,
        0 0 0 12px #555,
        0 8px 30px rgba(0, 0, 0, 0.5);
      overflow: hidden;
      touch-action: none;
      user-select: none;
    }
    .icon {
      position: absolute;
      box-sizing: border-box;
      border-radius: 50%;
      border: 0 solid #fff;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #fff;
      opacity: 0.5;
      cursor: grab;
      transition:
        left 0.15s,
        top 0.15s,
        opacity 0.15s;
    }
    .icon.on {
      opacity: 1;
    }
    .icon.dragging {
      transition: none;
      cursor: grabbing;
      opacity: 1;
      z-index: 1;
    }
    .label {
      position: absolute;
      left: 0;
      right: 0;
      transform: translateY(-50%);
      text-align: center;
      color: #f2e6b8;
      font-family: "Space Mono", ui-monospace, monospace;
      font-weight: 700;
      white-space: nowrap;
      pointer-events: none;
    }
    .empty {
      position: absolute;
      inset: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #888;
      font-size: 14px;
    }
  `;customElements.define("dial-ring",L);var Ue=50,N=class extends g{constructor(){super(),this.domains=[],this.value="",this.placeholder="Search by name or ID",this.query="",this.open=!1,this.active=0}name(t){return t.attributes.friendly_name||t.entity_id}results(){let t=this.query.toLowerCase().split(/\s+/).filter(Boolean);return Object.values(this.hass.states).filter(e=>this.domains.includes(e.entity_id.split(".")[0])).filter(e=>!this.integration||this.hass.entities[e.entity_id]?.platform===this.integration&&e.state!=="unavailable").filter(e=>{let i=`${e.entity_id} ${this.name(e)}`.toLowerCase();return t.every(s=>i.includes(s))}).sort((e,i)=>this.name(e).localeCompare(this.name(i))).slice(0,Ue)}pick(t){this.open=!1,this.query="",this.dispatchEvent(new CustomEvent("value-changed",{detail:t.entity_id}))}keydown(t,e){if(t.key==="ArrowDown"||t.key==="ArrowUp"){t.preventDefault(),this.open=!0;let i=t.key==="ArrowDown"?1:-1;this.active=Math.max(0,Math.min(e.length-1,this.active+i)),this.renderRoot.querySelector(`[data-index="${this.active}"]`)?.scrollIntoView({block:"nearest"})}else t.key==="Enter"&&this.open&&e[this.active]?(t.preventDefault(),this.pick(e[this.active])):t.key==="Escape"&&(this.open=!1)}render(){let t=this.hass.states[this.value],e=this.open?this.results():[];return o`
      <input
        .value=${this.open?this.query:t?`${this.name(t)} (${this.value})`:this.value}
        placeholder=${this.placeholder}
        @focus=${()=>(this.open=!0,this.query="",this.active=0)}
        @blur=${()=>this.open=!1}
        @input=${i=>(this.query=i.target.value,this.active=0,this.open=!0)}
        @keydown=${i=>this.keydown(i,e)}
      />
      ${this.open?o`<ul class="results">
            ${e.length?e.map((i,s)=>o`<li
                    data-index=${s}
                    class=${s===this.active?"active":""}
                    @mousedown=${r=>(r.preventDefault(),this.pick(i))}
                    @mouseenter=${()=>this.active=s}
                  >
                    <span class="name">${this.name(i)}</span>
                    <span class="id">${i.entity_id}</span>
                  </li>`):o`<li class="none">
                  ${this.integration==="music_assistant"?"No Music Assistant players found. Playlists need Music Assistant.":"No matching entities"}
                </li>`}
          </ul>`:l}
    `}};N.properties={hass:{attribute:!1},domains:{attribute:!1},integration:{type:String},value:{type:String},placeholder:{type:String},query:{state:!0},open:{state:!0},active:{state:!0}},N.styles=f`
    :host {
      display: block;
      position: relative;
    }
    input {
      box-sizing: border-box;
      width: 100%;
      font: inherit;
      color: var(--primary-text-color);
      background: var(--input-fill-color, var(--secondary-background-color));
      border: 1px solid var(--divider-color);
      border-radius: 6px;
      padding: 8px 10px;
    }
    input:focus {
      outline: none;
      border-color: var(--primary-color);
    }
    .results {
      position: absolute;
      top: calc(100% + 4px);
      left: 0;
      right: 0;
      z-index: 10;
      max-height: 320px;
      overflow-y: auto;
      margin: 0;
      padding: 4px;
      list-style: none;
      background: var(--card-background-color);
      border: 1px solid var(--divider-color);
      border-radius: 8px;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
    }
    li {
      display: flex;
      flex-direction: column;
      padding: 6px 10px;
      border-radius: 6px;
      cursor: pointer;
    }
    li.active {
      background: var(--secondary-background-color);
    }
    .name {
      color: var(--primary-text-color);
      font-weight: 500;
    }
    .id {
      color: var(--secondary-text-color);
      font-size: 12px;
    }
    .none {
      color: var(--secondary-text-color);
      cursor: default;
    }
  `;customElements.define("dial-entity-picker",N);var Oe=96,Re=["lightbulb","ceiling-light","lamp","floor-lamp","led-strip-variant","thermometer","radiator","fire","snowflake","fan","air-humidifier","water-boiler","blinds","curtains","garage","door","lock","power-plug","toggle-switch","television","speaker","playlist-music","music","sofa","bed","silverware","coffee","robot-vacuum","washing-machine","shower","weather-sunny","weather-night","gauge","valve"],xe,I=class extends g{constructor(){super(),this.value="",this.query="",this.open=!1,this.icons=[]}async load(){xe??=this.hass.callWS({type:"dial_builder/icons"}).then(t=>t.icons),this.icons=await xe}results(){let t=this.query.toLowerCase().replace(/^mdi:/,"").split(/[\s-]+/).filter(Boolean);if(!t.length)return Re;let e=this.icons.filter(s=>t.every(r=>s.includes(r))),i=t[0];return e.sort((s,r)=>+!s.startsWith(i)-+!r.startsWith(i)||s.length-r.length),e.slice(0,Oe)}pick(t){this.open=!1,this.query="",this.dispatchEvent(new CustomEvent("value-changed",{detail:`mdi:${t}`}))}opened(){this.open=!0,this.query="",this.load()}keydown(t,e){t.key==="Enter"&&e.length?(t.preventDefault(),this.pick(e[0])):t.key==="Escape"&&(this.open=!1)}render(){let t=this.open?this.results():[];return o`
      <div class="box">
        <ha-icon .icon=${this.value}></ha-icon>
        <input
          .value=${this.open?this.query:this.value}
          placeholder="Search icons, e.g. lamp"
          @focus=${this.opened}
          @blur=${()=>this.open=!1}
          @input=${e=>this.query=e.target.value}
          @keydown=${e=>this.keydown(e,t)}
        />
      </div>
      ${this.open?o`<div class="grid">
            ${t.length?t.map(e=>o`<button
                    title=${e}
                    class=${`mdi:${e}`===this.value?"current":""}
                    @mousedown=${i=>(i.preventDefault(),this.pick(e))}
                  >
                    <ha-icon .icon=${`mdi:${e}`}></ha-icon>
                  </button>`):o`<p class="none">No matching icons</p>`}
          </div>`:l}
    `}};I.properties={hass:{attribute:!1},value:{type:String},query:{state:!0},open:{state:!0},icons:{state:!0}},I.styles=f`
    :host {
      display: block;
      position: relative;
    }
    .box {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    input {
      flex: 1;
      box-sizing: border-box;
      font: inherit;
      color: var(--primary-text-color);
      background: var(--input-fill-color, var(--secondary-background-color));
      border: 1px solid var(--divider-color);
      border-radius: 6px;
      padding: 8px 10px;
    }
    input:focus {
      outline: none;
      border-color: var(--primary-color);
    }
    .grid {
      position: absolute;
      top: calc(100% + 4px);
      left: 0;
      right: 0;
      z-index: 10;
      max-height: 280px;
      overflow-y: auto;
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(44px, 1fr));
      gap: 4px;
      padding: 8px;
      background: var(--card-background-color);
      border: 1px solid var(--divider-color);
      border-radius: 8px;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
    }
    .grid button {
      height: 44px;
      display: flex;
      align-items: center;
      justify-content: center;
      border: 1px solid transparent;
      border-radius: 8px;
      background: none;
      color: var(--primary-text-color);
      cursor: pointer;
    }
    .grid button:hover {
      background: var(--secondary-background-color);
    }
    .grid button.current {
      border-color: var(--primary-color);
    }
    .none {
      grid-column: 1 / -1;
      margin: 4px;
      color: var(--secondary-text-color);
    }
  `;customElements.define("dial-icon-picker",I);var _e="dial_builder",ze={no_dashboard:"ESPHome Builder isn't linked to Home Assistant, so install from ESPHome Builder instead.",already_installing:"This Dial is already being installed.",not_in_dashboard:"ESPHome Builder doesn't list this Dial. Check that Dial Builder writes to ESPHome Builder's folder.",compile_failed:"Compiling failed. The log below shows why.",upload_failed:"The Dial didn't take the update. Check it's on and connected to Wi-Fi. A new Dial needs its first install over USB from ESPHome Builder."},je=400,Be=[[0,"Never"],[5,"5 seconds"],[10,"10 seconds"],[20,"20 seconds"],[30,"30 seconds"],[60,"1 minute"],[120,"2 minutes"],[300,"5 minutes"]],qe=[[0,"Never"],[15,"15 seconds"],[30,"30 seconds"],[60,"1 minute"],[120,"2 minutes"],[300,"5 minutes"],[600,"10 minutes"]],O=a=>"#"+a.replace(/^0x/i,"").toLowerCase();function Ve(a){return{styled:!0,key:a.key,type:a.type,entity:a.entity,label:a.label,icon:a.icon,colour:O(a.colour),playlists:(a.playlists||[]).map(t=>t.uri),unit:a.unit||"C"}}function Fe(a,t){return{enabled:!!a,satellite:a?.satellite||"",colour:O(a?.colour||t.voice_colour),frames:a?.frames||24,customAnimation:!!a?.animation&&a.gif!=="default",reset:!1}}var U=class extends g{constructor(){super();this.loaded=!1;this.dials=[],this.apps=[],this.selected=0,this.errors={},this.dirty=!1,this.saving=!1,this.message="",this.creating=!1,this.picking=!1,this.createForm={}}updated(){let e=this.renderRoot.querySelector(".log");e&&(e.scrollTop=e.scrollHeight),this.hass&&!this.loaded&&(this.loaded=!0,Promise.all(["config_subentries","selector"].map(i=>this.hass.loadBackendTranslation(i,_e))).then(()=>this.requestUpdate()),this.load())}t(e,i){return this.hass.localize(`component.${_e}.${e}`)||i}async load(e){let{dials:i,meta:s}=await this.hass.callWS({type:"dial_builder/list"});this.dials=i,this.meta=s;let r=i.find(n=>n.dial_id===(e||this.current))||i[0];r?this.open(r):this.creating=!0}open(e){this.current=e.dial_id,this.apps=e.apps.map(Ve),this.voice=Fe(e.voice,this.meta),this.screen={...e.screen},this.voice.customAnimation&&this.loadStoredAnimation(e),this.selected=0,this.errors={},this.dirty=!1,this.message="",e.apps.some(i=>i.type==="media")&&this.loadPlaylists()}async loadStoredAnimation(e){let{path:i}=await this.hass.callWS({type:"auth/sign_path",path:`/api/dial_builder/animation/${e.dial_id}?v=${e.voice?.animation}`,expires:3600});this.current===e.dial_id&&this.voice&&(this.voice={...this.voice,storedUrl:i})}switchTo(e){e.dial_id!==this.current&&(this.dirty&&!confirm("Discard unsaved changes to this Dial?")||(this.creating=!1,this.open(e)))}async loadPlaylists(){this.playlists===void 0&&(this.playlists=null,this.playlists=(await this.hass.callWS({type:"dial_builder/playlists"})).playlists)}change(){this.dirty=!0,this.message=""}addApp(e){let i=this.meta.types[e];this.apps=[...this.apps,{type:e,entity:"",label:"",icon:i.icon,colour:O(i.colour),playlists:[],unit:"C"}],this.selected=this.apps.length-1,this.picking=!1,e==="media"&&this.loadPlaylists(),this.change()}chooseEntity(e){let i=this.apps[this.selected],s=this.meta.domain_types[e.split(".")[0]]||"",r={entity:e,type:s};if(s&&(!i.styled||s!==i.type)){let n=this.meta.types[s];r.icon=this.hass.states[e]?.attributes.icon||n.icon,r.colour=O(n.colour)}s==="media"&&this.loadPlaylists(),this.updateApp(r)}updateApp(e){this.apps=this.apps.map((i,s)=>s===this.selected?{...i,...e}:i),this.change()}removeApp(e){this.apps=this.apps.filter((i,s)=>s!==e),this.selected=Math.max(0,Math.min(this.selected,this.apps.length-1)),this.change()}moveApp(e,i){if(e===i||i<0||i>=this.apps.length)return;let s=[...this.apps];s.splice(i,0,s.splice(e,1)[0]),this.apps=s,this.selected===e?this.selected=i:e<this.selected&&i>=this.selected?this.selected-=1:e>this.selected&&i<=this.selected&&(this.selected+=1),this.change()}updateVoice(e){this.voice={...this.voice,...e},this.change()}async uploadGif(e){let i=new FormData;i.append("file",e);let s=await this.hass.fetchWithAuth("/api/file_upload",{method:"POST",body:i});if(!s.ok){this.errors={...this.errors,voice:{animation:"upload_failed"}};return}let{file_id:r}=await s.json();this.updateVoice({animation:r,animationName:e.name,previewUrl:URL.createObjectURL(e),reset:!1})}async save(){let e=this.voice;this.saving=!0;try{let i=await this.hass.callWS({type:"dial_builder/save",dial_id:this.current,apps:this.apps.map(({styled:r,...n})=>({...n,playlists:n.type==="media"?n.playlists:void 0})),voice:e.enabled?{satellite:e.satellite,colour:e.colour,frames:e.frames,animation:e.animation,reset_animation:e.reset}:null,screen:this.screen});if(i.errors){this.errors=i.errors;let r=Object.keys(i.errors).find(n=>/^\d+$/.test(n));return r!==void 0&&(this.selected=Number(r)),!1}let s=this.dials.find(r=>r.dial_id===this.current);return s.apps=i.apps,s.voice=i.voice??null,s.screen={...this.screen},this.open(s),this.message=this.meta.can_install?"Config written. Choose Install on Dial to put it on the Dial.":"Config written. Install it from ESPHome Builder.",!0}catch(i){return this.errors={base:i?.message||String(i)},!1}finally{this.saving=!1}}duplicate(){if(this.dirty&&!confirm("Discard unsaved changes to this Dial?"))return;let e=this.dials.find(i=>i.dial_id===this.current);this.createForm={friendly_name:`${e.title} copy`,copy_from:e.dial_id},this.errors={},this.creating=!0}async create(){let e=this.createForm,i=await this.hass.callWS({type:"dial_builder/create",friendly_name:e.friendly_name||"",...e.api_key?{api_key:e.api_key}:{},...e.copy_from?{copy_from:e.copy_from}:{board:e.board||this.meta?.default_board||""}});if(i.errors){this.errors={create:i.errors};return}this.creating=!1,this.createForm={},this.errors={},await this.load(i.dial_id)}async startInstall(){if(this.install={stage:"saving",log:[]},this.dirty&&!await this.save()){this.install=void 0;return}this.message="",this.install={stage:"compiling",log:[]},this.unsubscribe=await this.hass.connection.subscribeMessage(e=>this.onInstallEvent(e),{type:"dial_builder/install",dial_id:this.current})}onInstallEvent(e){if(!this.install)return;let i={...this.install};e.line!==void 0&&(i.log=[...i.log,...e.line.split(/\r?\n|\r/)].slice(-je)),e.stage&&(i.stage=e.stage),e.progress!==void 0&&(i.progress=e.progress),e.error&&(i.error=e.error),this.install=i,(e.stage==="done"||e.stage==="failed")&&this.stopListening()}stopListening(){this.unsubscribe?.(),this.unsubscribe=void 0}disconnectedCallback(){super.disconnectedCallback(),this.stopListening()}renderInstall(){let e=this.install,i=this.dials.find(n=>n.dial_id===this.current);if(!e||e.hidden||!i)return l;let s=e.stage!=="done"&&e.stage!=="failed",r={saving:"Saving the config\u2026",compiling:"Compiling the firmware. This can take a few minutes, longer the first time.",uploading:`Sending it to the Dial over Wi-Fi\u2026 ${e.progress??0}%`,done:"Installed. The Dial is restarting with the new config.",failed:ze[e.error??""]??`Install failed (${e.error}).`}[e.stage];return o`<div class="scrim">
      <div class="dialog install" role="dialog" aria-modal="true">
        <h2>Install on ${i.title}</h2>
        <p class=${e.stage==="failed"?"error":e.stage==="done"?"ok":""}>${r}</p>
        ${s?o`<div class="bar">
              <span
                class=${e.stage==="uploading"?"":"busy"}
                style=${e.stage==="uploading"?`width: ${e.progress??0}%`:""}
              ></span>
            </div>`:l}
        ${e.log.length?o`<details ?open=${e.stage==="failed"}>
              <summary>Log</summary>
              <pre class="log">${e.log.join(`
`)}</pre>
            </details>`:l}
        <div class="actions">
          <button
            class="${s?"secondary":"primary"}"
            @click=${()=>this.install=s?{...e,hidden:!0}:void 0}
          >
            ${s?"Hide":"Close"}
          </button>
        </div>
        ${s?o`<p class="small">Hiding this doesn't stop the install.</p>`:l}
      </div>
    </div>`}async deleteDial(){this.deleting={...this.deleting,busy:!0},await this.hass.callWS({type:"dial_builder/delete",dial_id:this.current,delete_files:this.deleting.deleteFiles}),this.deleting=void 0,this.current=void 0,this.dirty=!1,await this.load()}renderDelete(){let e=this.dials.find(i=>i.dial_id===this.current);return!this.deleting||!e?l:o`<div class="scrim" @click=${()=>!this.deleting?.busy&&(this.deleting=void 0)}>
      <div class="dialog" role="alertdialog" aria-modal="true" @click=${i=>i.stopPropagation()}>
        <h2>Delete ${e.title}?</h2>
        <p>
          This removes the Dial from Dial Builder. The Dial itself keeps running its current firmware until you install
          something else on it.
        </p>
        <label class="check">
          <input
            type="checkbox"
            .checked=${this.deleting.deleteFiles}
            @change=${i=>this.deleting={...this.deleting,deleteFiles:i.target.checked}}
          />
          Also delete its ESPHome files (${e.name}.yaml and dial_builder/${e.name}/, including custom.yaml)
        </label>
        <div class="actions">
          <button class="secondary" ?disabled=${this.deleting.busy} @click=${()=>this.deleting=void 0}>
            Cancel
          </button>
          <button class="danger" ?disabled=${this.deleting.busy} @click=${this.deleteDial}>
            ${this.deleting.busy?"Deleting\u2026":"Delete"}
          </button>
        </div>
      </div>
    </div>`}error(e,i="config_subentries.dial"){return e==="required"?"Choose an entity.":e==="upload_failed"?"The upload failed.":this.t(`${i}.error.${e}`,e)}boardLabel(e){return e?this.meta?.boards?.[e]||e:""}render(){return this.meta?o`
      <div class="toolbar">
        <ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button>
        <h1>Dial Builder</h1>
      </div>
      <div class="tabs">
        ${this.dials.map(e=>o`<button
            class="tab ${!this.creating&&e.dial_id===this.current?"active":""}"
            @click=${()=>this.switchTo(e)}
          >
            ${e.title}
          </button>`)}
        <button class="tab add ${this.creating?"active":""}" @click=${()=>this.creating=!0}>
          + New Dial
        </button>
        ${!this.creating&&this.current?o`<button class="link duplicate" @click=${this.duplicate}>
                <ha-icon icon="mdi:content-copy"></ha-icon> Duplicate
              </button>
              <button class="link delete" @click=${()=>this.deleting={deleteFiles:!1,busy:!1}}>
                <ha-icon icon="mdi:delete-outline"></ha-icon> Delete Dial
              </button>`:l}
      </div>
      ${this.renderDelete()} ${this.renderInstall()}
      ${this.creating?this.renderCreate():this.renderDial()}
    `:o`<div class="loading">Loading…</div>`}renderCreate(){let e=this.createForm,i=this.errors.create||{},s=(r,n,d="")=>o`
      <label>
        ${n}
        <input
          .value=${e[r]||""}
          placeholder=${d}
          @input=${c=>this.createForm={...e,[r]:c.target.value}}
        />
        ${i[r]?o`<span class="error">${this.error(i[r])}</span>`:l}
      </label>
    `;return o`<div class="card narrow">
      <h2>New Dial</h2>
      ${s("friendly_name","Name","Kitchen Dial")}
      <p class="hint">${this.t("config_subentries.dial.step.user.data_description.friendly_name","")}</p>
      ${this.dials.length?o`<label>
            Start from
            <select
              .value=${e.copy_from||""}
              @change=${r=>this.createForm={...e,copy_from:r.target.value}}
            >
              <option value="">An empty Dial</option>
              ${this.dials.map(r=>o`<option value=${r.dial_id} ?selected=${r.dial_id===e.copy_from}>
                    A copy of ${r.title}
                  </option>`)}
            </select>
          </label>`:l}
      ${e.copy_from?o`<p class="hint">
            Hardware: ${this.boardLabel(this.dials.find(r=>r.dial_id===e.copy_from)?.board)} (same as
            ${this.dials.find(r=>r.dial_id===e.copy_from)?.title})
          </p>`:o`<label>
            Hardware
            <select
              .value=${e.board||this.meta?.default_board||""}
              @change=${r=>this.createForm={...e,board:r.target.value}}
            >
              ${Object.entries(this.meta?.boards||{}).map(([r,n])=>o`<option value=${r} ?selected=${r===(e.board||this.meta?.default_board)}>
                  ${n}
                </option>`)}
            </select>
          </label>`}
      <details>
        <summary>API key</summary>
        ${s("api_key","API key secret name","generated for you")}
        <p class="hint">${this.t("config_subentries.dial.step.user.data_description.api_key","")}</p>
      </details>
      ${i.base?o`<p class="error">${this.error(i.base)}</p>`:l}
      <div class="actions">
        ${this.dials.length?o`<button
              class="secondary"
              @click=${()=>{this.creating=!1,this.createForm={}}}
            >
              Cancel
            </button>`:l}
        <button class="primary" ?disabled=${!e.friendly_name} @click=${this.create}>Create</button>
      </div>
    </div>`}renderDial(){let e=this.apps.length?this.meta.layouts[String(this.apps.length)]:void 0,i=this.errors.base;return o`
      <div class="layout">
        <div class="preview">
          <dial-ring
            .apps=${this.apps}
            .layout=${e}
            .selected=${this.selected}
            .scale=${this.narrow?1.2:1.6}
            .namesInCapitals=${this.meta.names_in_capitals}
            @select=${s=>this.selected=s.detail}
            @reorder=${s=>this.moveApp(s.detail.from,s.detail.to)}
          ></dial-ring>
          <p class="hint">Drag icons around the ring to change the order. Click one to edit it.</p>
          <p class="hint">
            Hardware: ${this.boardLabel(this.dials.find(s=>s.dial_id===this.current)?.board)}
          </p>
        </div>
        <div class="side">
          ${this.renderList()} ${this.apps[this.selected]?this.renderEditor():l} ${this.renderVoice()}
          ${this.renderScreen()}
        </div>
      </div>
      <div class="savebar">
        ${i?o`<span class="error">${this.error(i)}</span>`:l}
        ${this.message?o`<span class="ok">${this.message}</span>`:l}
        <button
          class=${this.meta.can_install?"secondary":"primary"}
          ?disabled=${!this.dirty||this.saving}
          @click=${this.save}
        >
          ${this.saving?"Saving\u2026":"Save and write config"}
        </button>
        ${this.meta.can_install?this.install?.hidden?o`<button class="primary" @click=${()=>this.install={...this.install,hidden:!1}}>
                Installing… show progress
              </button>`:o`<button class="primary" ?disabled=${this.saving||!!this.install} @click=${this.startInstall}>
                ${this.dirty?"Save and install on Dial":"Install on Dial"}
              </button>`:l}
      </div>
    `}renderList(){let e=this.apps.length>=this.meta.max_apps;return o`<div class="card">
      <h2>Entities</h2>
      <ol class="list">
        ${this.apps.map((i,s)=>o`<li
            class=${s===this.selected?"selected":""}
            draggable="true"
            @dragstart=${r=>r.dataTransfer.setData("text/plain",String(s))}
            @dragover=${r=>r.preventDefault()}
            @drop=${r=>this.moveApp(Number(r.dataTransfer.getData("text/plain")),s)}
            @click=${()=>this.selected=s}
          >
            <span class="handle">⠿</span>
            <span class="swatch" style="background:${i.colour}"><ha-icon .icon=${i.icon}></ha-icon></span>
            <span class="name">${i.label||this.hass.states[i.entity]?.attributes.friendly_name||i.entity||"New entity"}</span>
            ${this.errors[String(s)]?o`<span class="badge">!</span>`:l}
            <button class="icon-btn" title="Remove" @click=${r=>(r.stopPropagation(),this.removeApp(s))}>
              ✕
            </button>
          </li>`)}
      </ol>
      ${this.picking?o`<p class="hint">What do you want to add?</p>
            <div class="types">
              ${Object.entries(this.meta.types).map(([i,s])=>o`<button class="type" @click=${()=>this.addApp(i)}>
                  <span class="swatch" style="background:${O(s.colour)}"><ha-icon .icon=${s.icon}></ha-icon></span>
                  ${this.typeName(i)}
                </button>`)}
            </div>
            <button class="secondary" @click=${()=>this.picking=!1}>Cancel</button>`:o`<button class="secondary" ?disabled=${e} @click=${()=>this.picking=!0}>+ Add entity</button>`}
    </div>`}typeName(e){return this.t(`selector.app_type.options.${e}`,e)}renderEditor(){let e=this.apps[this.selected],i=this.errors[String(this.selected)]||{},s=n=>i[n]?o`<span class="error">${this.error(i[n])}</span>`:l,r=e.entity&&!e.type;return o`<div class="card">
      <h2>${e.type?this.typeName(e.type):"New entity"}</h2>
      <label>
        Entity
        <dial-entity-picker
          .hass=${this.hass}
          .domains=${this.meta.types[e.type]?.domains||Object.keys(this.meta.domain_types)}
          .integration=${this.meta.types[e.type]?.integration}
          .value=${e.entity}
          @value-changed=${n=>this.chooseEntity(n.detail)}
        ></dial-entity-picker>
        ${r?o`<span class="error">${this.error("unsupported_entity")}</span>`:s("entity")}
      </label>
      ${this.meta.types[e.type]?.holds?o`<p class="hint">Long-press the Dial's screen to lock or unlock. A tap only shows a hint.</p>`:l}
      <label>
        Label
        <input
          .value=${e.label}
          placeholder=${this.hass.states[e.entity]?.attributes.friendly_name||""}
          @input=${n=>this.updateApp({label:n.target.value})}
        />
      </label>
      <div class="row">
        <label class="grow">
          Icon
          <dial-icon-picker
            .hass=${this.hass}
            .value=${e.icon}
            @value-changed=${n=>this.updateApp({icon:n.detail,styled:!0})}
          ></dial-icon-picker>
          ${s("icon")}
        </label>
        <label>
          Colour
          <input
            type="color"
            .value=${e.colour}
            @input=${n=>this.updateApp({colour:n.target.value,styled:!0})}
          />
        </label>
      </div>
      ${e.type==="media"?this.renderPlaylists(e):l}
      ${e.type==="climate"?this.renderClimateUnit(e):l}
    </div>`}renderClimateUnit(e){return o`<label>
      Temperature unit
      <select
        .value=${e.unit||"C"}
        @change=${i=>this.updateApp({unit:i.target.value})}
      >
        <option value="C">Celsius (°C)</option>
        <option value="F">Fahrenheit (°F)</option>
      </select>
    </label>`}renderPlaylists(e){return this.playlists===null?o`<p class="hint">Loading playlists…</p>`:this.playlists?.length?o`<fieldset>
      <legend>Playlists</legend>
      <div class="playlists">
        ${this.playlists.map(i=>o`<label class="check">
            <input
              type="checkbox"
              .checked=${e.playlists.includes(i.uri)}
              @change=${s=>this.updateApp({playlists:s.target.checked?[...e.playlists,i.uri]:e.playlists.filter(r=>r!==i.uri)})}
            />
            ${i.name}
          </label>`)}
      </div>
    </fieldset>`:o`<p class="hint">Music Assistant playlists appear here when it is set up.</p>`}updateScreen(e){let i={...this.screen,...e};i.idle_brightness=Math.min(i.idle_brightness,i.brightness),(!i.idle_after||!i.idle_brightness)&&(i.clock=!1),this.screen=i,this.change()}renderBackButtonOption(e){let i=this.dials.find(r=>r.dial_id===this.current)?.board,s=!!i&&this.meta.no_encoder_boards.includes(i);return o`
      <label class="check">
        <input
          type="checkbox"
          .checked=${s||e.back_button}
          ?disabled=${s}
          @change=${r=>this.updateScreen({back_button:r.target.checked})}
        />
        Show a back button on app pages
      </label>
      <p class="hint">
        ${s?"This board has no knob, so the on-screen back button is its way home and can't be turned off.":"A small arrow at the bottom of each app page that returns to the menu. Swiping right and pressing the knob still work."}
      </p>
    `}renderClockOption(e){let i=this.dials.find(r=>r.dial_id===this.current)?.board;if(!i||!this.meta.clock_boards.includes(i))return o`<p class="hint">This board has no spare flash for an idle clock.</p>`;let s=!e.idle_brightness;return o`
      <label class="check">
        <input
          type="checkbox"
          .checked=${e.clock}
          ?disabled=${s}
          @change=${r=>this.updateScreen({clock:r.target.checked})}
        />
        Show a clock while idle
      </label>
      ${s?o`<p class="hint">Set an idle brightness above Off to see the clock; at Off the screen is dark.</p>`:e.clock?o`<label class="check">
                <input
                  type="checkbox"
                  .checked=${e.clock_seconds}
                  @change=${r=>this.updateScreen({clock_seconds:r.target.checked})}
                />
                Show the seconds hand
              </label>
              <p class="hint">
                An analog clock at the idle brightness. It also appears as an Idle clock switch in Home Assistant. It
                needs the Dial to know the time from Home Assistant, and it stays out of the way of a playing track.
              </p>`:l}
    `}renderScreen(){let e=this.screen,i=(r,n,d,c)=>o`
      <label>
        ${r}: ${e[n]?`${e[n]}%`:"Off"}
        <input
          type="range"
          min=${d}
          max=${c}
          step="5"
          .value=${String(e[n])}
          @input=${p=>this.updateScreen({[n]:Number(p.target.value)})}
        />
      </label>
    `,s=(r,n,d)=>o`
      <label>
        ${r}
        <select @change=${c=>this.updateScreen({[n]:Number(c.target.value)})}>
          ${d.map(([c,p])=>o`<option value=${c} ?selected=${c===e[n]}>${p}</option>`)}
        </select>
      </label>
    `;return o`<div class="card">
      <h2>Screen</h2>
      ${i("Brightness","brightness",10,100)} ${this.renderBackButtonOption(e)}
      ${this.apps.some(r=>r.type==="media")?o`${s("While music plays, show it again after","now_playing_after",Be)}
            <p class="hint">How long the Dial waits after you last touch it before going back to the playing track.</p>`:l}
      ${s("When idle, dim after","idle_after",qe)}
      ${e.idle_after?o`${i("Idle brightness","idle_brightness",0,e.brightness)}
            <p class="hint">
              Turning the dial, pressing the button or touching the screen wakes it. That first touch only wakes the
              screen, so nothing gets pressed by accident.
            </p>
            ${this.renderClockOption(e)}`:l}
      <p class="hint">
        These settings are also entities on the Dial's device page in Home Assistant, with a Wake screen button, so
        automations can change them. After a restart the Dial goes back to the values set here.
      </p>
    </div>`}renderVoice(){let e=this.voice,i=this.errors.voice||{};return o`<div class="card">
      <h2>Voice screen</h2>
      <label class="check">
        <input
          type="checkbox"
          .checked=${e.enabled}
          @change=${s=>this.updateVoice({enabled:s.target.checked})}
        />
        Show an animation while the satellite listens, thinks and speaks
      </label>
      ${e.enabled?o`
            <label>
              Assist satellite
              <dial-entity-picker
                .hass=${this.hass}
                .domains=${["assist_satellite"]}
                .value=${e.satellite}
                @value-changed=${s=>this.updateVoice({satellite:s.detail})}
              ></dial-entity-picker>
              ${i.satellite?o`<span class="error">${this.error(i.satellite)}</span>`:l}
            </label>
            <div class="row">
              <label class="grow">
                Frames: ${e.frames}
                <input
                  type="range"
                  min="4"
                  max=${this.meta.max_frames}
                  .value=${String(e.frames)}
                  @input=${s=>this.updateVoice({frames:Number(s.target.value)})}
                />
              </label>
              <label>
                Text colour
                <input
                  type="color"
                  .value=${e.colour}
                  @input=${s=>this.updateVoice({colour:s.target.value})}
                />
              </label>
            </div>
            <div class="animation">
              <div class="anim-preview">
                ${!e.reset&&(e.previewUrl||e.storedUrl)?o`<img src=${e.previewUrl||e.storedUrl} alt="Voice animation" />`:o`<ha-icon icon="mdi:animation-play-outline"></ha-icon>`}
              </div>
              <div class="animation-info">
                <span>
                  ${e.animationName&&!e.reset?o`${e.animationName} <span class="hint">(not saved yet)</span>`:e.customAnimation&&!e.reset?"Your uploaded animation":e.reset?o`Default animation <span class="hint">(not saved yet)</span>`:"Default animation (pulsing rings)"}
                </span>
                <div class="actions-row">
                  <label class="file-button">
                    ${e.customAnimation||e.animationName?"Replace animation":"Upload animation"}
                    <input
                      type="file"
                      accept=".gif,image/gif"
                      hidden
                      @change=${s=>{let r=s.target.files?.[0];r&&this.uploadGif(r)}}
                    />
                  </label>
                  ${(e.customAnimation||e.animationName)&&!e.reset?o`<button
                        class="secondary"
                        @click=${()=>this.updateVoice({reset:!0,animation:void 0,animationName:void 0,previewUrl:void 0})}
                      >
                        Use default
                      </button>`:l}
                </div>
                ${i.animation?o`<span class="error">${this.error(i.animation)}</span>`:l}
              </div>
            </div>
          `:l}
    </div>`}};U.properties={hass:{attribute:!1},narrow:{type:Boolean},dials:{state:!0},meta:{state:!0},current:{state:!0},apps:{state:!0},voice:{state:!0},selected:{state:!0},errors:{state:!0},dirty:{state:!0},saving:{state:!0},message:{state:!0},playlists:{state:!0},creating:{state:!0},picking:{state:!0},deleting:{state:!0},install:{state:!0},screen:{state:!0},createForm:{state:!0}},U.styles=f`
    :host {
      display: block;
      min-height: 100vh;
      background: var(--primary-background-color);
      color: var(--primary-text-color);
      font-family: var(--paper-font-body1_-_font-family, Roboto, sans-serif);
    }
    .toolbar {
      display: flex;
      align-items: center;
      height: var(--header-height, 56px);
      padding: 0 12px;
      background: var(--app-header-background-color, var(--primary-color));
      color: var(--app-header-text-color, #fff);
    }
    h1 {
      font-size: 20px;
      font-weight: 400;
      margin: 0 0 0 12px;
    }
    h2 {
      font-size: 16px;
      font-weight: 500;
      margin: 0 0 12px;
    }
    .tabs {
      display: flex;
      gap: 8px;
      padding: 12px 16px 0;
      flex-wrap: wrap;
    }
    .tab {
      border: 1px solid var(--divider-color);
      background: var(--card-background-color);
      color: var(--primary-text-color);
      border-radius: 18px;
      padding: 6px 14px;
      cursor: pointer;
      font: inherit;
    }
    .tab.active {
      background: var(--primary-color);
      border-color: var(--primary-color);
      color: var(--text-primary-color, #fff);
    }
    .link {
      display: flex;
      align-items: center;
      gap: 4px;
      background: none;
      border: none;
      cursor: pointer;
      font: inherit;
      --mdc-icon-size: 20px;
    }
    .duplicate {
      margin-left: auto;
      color: var(--primary-color);
    }
    .delete {
      color: var(--error-color);
    }
    button.danger {
      border-radius: 18px;
      padding: 8px 16px;
      border: 1px solid var(--error-color);
      background: var(--error-color);
      color: #fff;
    }
    .scrim {
      position: fixed;
      inset: 0;
      z-index: 20;
      background: rgba(0, 0, 0, 0.6);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 16px;
    }
    .dialog {
      max-width: 460px;
      background: var(--card-background-color);
      border-radius: 16px;
      padding: 24px;
      box-shadow: 0 16px 48px rgba(0, 0, 0, 0.5);
    }
    .dialog h2 {
      font-size: 20px;
    }
    .dialog p {
      color: var(--secondary-text-color);
      line-height: 1.5;
    }
    .dialog.install {
      width: 560px;
      max-width: 100%;
      box-sizing: border-box;
    }
    .bar {
      height: 6px;
      border-radius: 3px;
      background: var(--divider-color);
      overflow: hidden;
      margin: 8px 0 16px;
    }
    .bar span {
      display: block;
      height: 100%;
      background: var(--primary-color);
      transition: width 0.3s;
    }
    .bar span.busy {
      width: 30%;
      animation: slide 1.4s ease-in-out infinite;
    }
    @keyframes slide {
      from {
        transform: translateX(-100%);
      }
      to {
        transform: translateX(340%);
      }
    }
    .log {
      max-height: 240px;
      overflow: auto;
      font-size: 11px;
      line-height: 1.4;
      background: var(--primary-background-color);
      border-radius: 8px;
      padding: 8px;
      white-space: pre-wrap;
      word-break: break-all;
    }
    .small {
      font-size: 12px;
    }
    .layout {
      display: flex;
      flex-wrap: wrap;
      gap: 24px;
      padding: 16px 16px 96px;
      align-items: flex-start;
    }
    .preview {
      flex: 0 0 auto;
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 24px;
      position: sticky;
      top: 16px;
      max-width: 100%;
      box-sizing: border-box;
    }
    .preview .hint {
      text-align: center;
      max-width: 320px;
    }
    @media (max-width: 870px) {
      .preview {
        position: static;
        width: 100%;
        padding: 16px 0;
      }
    }
    .side {
      flex: 1 1 360px;
      display: flex;
      flex-direction: column;
      gap: 16px;
      max-width: 640px;
    }
    .card {
      background: var(--card-background-color);
      border-radius: var(--ha-card-border-radius, 12px);
      border: 1px solid var(--divider-color);
      padding: 16px;
    }
    .card.narrow {
      max-width: 480px;
      margin: 16px;
    }
    label {
      display: flex;
      flex-direction: column;
      gap: 4px;
      margin-bottom: 12px;
      font-size: 14px;
      color: var(--secondary-text-color);
    }
    label.check {
      flex-direction: row;
      align-items: center;
      gap: 8px;
      color: var(--primary-text-color);
    }
    input:not([type="checkbox"]):not([type="color"]):not([type="range"]):not([type="file"]),
    select {
      font: inherit;
      color: var(--primary-text-color);
      background: var(--input-fill-color, var(--secondary-background-color));
      border: 1px solid var(--divider-color);
      border-radius: 6px;
      padding: 8px 10px;
    }
    input[type="color"] {
      width: 56px;
      height: 38px;
      border: 1px solid var(--divider-color);
      border-radius: 6px;
      background: none;
      padding: 2px;
    }
    .row {
      display: flex;
      gap: 12px;
      align-items: flex-end;
    }
    .grow {
      flex: 1;
    }
    .list {
      list-style: none;
      margin: 0 0 12px;
      padding: 0;
    }
    .list li {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 6px 8px;
      border-radius: 8px;
      cursor: pointer;
    }
    .list li.selected {
      background: var(--secondary-background-color);
    }
    .handle {
      cursor: grab;
      color: var(--secondary-text-color);
    }
    .swatch {
      width: 32px;
      height: 32px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #fff;
      --mdc-icon-size: 20px;
    }
    .name {
      flex: 1;
    }
    .types {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(170px, 1fr));
      gap: 8px;
      margin-bottom: 12px;
    }
    .type {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 8px;
      border: 1px solid var(--divider-color);
      border-radius: 10px;
      background: var(--secondary-background-color);
      color: var(--primary-text-color);
      text-align: left;
    }
    .type:hover {
      border-color: var(--primary-color);
    }
    .badge {
      color: var(--error-color);
      font-weight: 700;
    }
    button {
      font: inherit;
      cursor: pointer;
    }
    button.primary,
    button.secondary {
      border-radius: 18px;
      padding: 8px 16px;
      border: 1px solid var(--primary-color);
    }
    button.primary {
      background: var(--primary-color);
      color: var(--text-primary-color, #fff);
    }
    button.secondary {
      background: none;
      color: var(--primary-color);
    }
    button:disabled {
      opacity: 0.5;
      cursor: default;
    }
    .icon-btn {
      background: none;
      border: none;
      color: var(--secondary-text-color);
    }
    fieldset {
      border: 1px solid var(--divider-color);
      border-radius: 8px;
      padding: 8px 12px;
    }
    legend {
      font-size: 14px;
      color: var(--secondary-text-color);
    }
    .animation {
      display: flex;
      gap: 16px;
      align-items: center;
    }
    .anim-preview {
      flex: 0 0 auto;
      width: 96px;
      height: 96px;
      border-radius: 50%;
      background: #000;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      color: var(--secondary-text-color);
      --mdc-icon-size: 40px;
    }
    .anim-preview img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .animation-info {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .actions-row {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
    }
    .file-button {
      display: inline-block;
      margin: 0;
      border-radius: 18px;
      padding: 8px 16px;
      border: 1px solid var(--primary-color);
      color: var(--primary-color);
      cursor: pointer;
      font-size: inherit;
    }
    .playlists {
      max-height: 220px;
      overflow: auto;
    }
    .playlists label {
      margin-bottom: 4px;
    }
    .hint {
      font-size: 13px;
      color: var(--secondary-text-color);
    }
    .error {
      color: var(--error-color);
      font-size: 13px;
    }
    .ok {
      color: var(--success-color, #43a047);
    }
    .savebar {
      position: fixed;
      bottom: 0;
      left: var(--mdc-drawer-width, 0);
      right: 0;
      display: flex;
      justify-content: flex-end;
      align-items: center;
      gap: 16px;
      padding: 12px 24px;
      background: var(--card-background-color);
      border-top: 1px solid var(--divider-color);
    }
    .actions {
      display: flex;
      justify-content: flex-end;
      gap: 8px;
      margin-top: 12px;
    }
    details summary {
      cursor: pointer;
      margin-bottom: 8px;
    }
    .loading {
      padding: 32px;
    }
  `;customElements.define("dial-builder-panel",U);
/*! Bundled license information:

@lit/reactive-element/css-tag.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/reactive-element.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/lit-html.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-element/lit-element.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/is-server.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)
*/
