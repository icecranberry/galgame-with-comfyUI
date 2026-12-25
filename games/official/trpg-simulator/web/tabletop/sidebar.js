import {Hooks} from './core.js';

const labels={actors:'队伍',scenes:'场景',journal:'日志',combat:'遭遇',chat:'消息',compendium:'资料',playlists:'音乐',settings:'扩展'};
const sections=['items','macros','tables','cards'];
const collections={chat:'messages',combat:'combats',compendium:'packs'};
const directories={scenes:'SceneDirectory',journal:'JournalDirectory',combat:'CombatTracker',playlists:'PlaylistDirectory',
  items:'ItemDirectory',tables:'RollTableDirectory',cards:'CardsDirectory',macros:'MacroDirectory',compendium:'CompendiumDirectory'};

// Several document directories share one scrollable page on this tabletop.
// Modules still address them by their individual sidebar identifiers.
export class Sidebar {
  constructor(views,initial,action) {
    this.views=views;
    this.tabGroups={primary:initial};
    this.element=document.querySelector('main > aside');
    this.panel=this.element.querySelector('#panel');
    this.nav=this.element.querySelector('#tabs');
    this.directories=this.element.querySelector('#directories');
    this.tabs=Object.create(null);
    this.popouts={};
    for (const id of ['story',...Object.keys(labels),...sections]) {
      // The reader is a local view, not a Foundry document directory.
      if (id==='story') {
        this.tabs.story={tabName:id,element:this.panel};
        continue;
      }
      // Instantiate registered tab classes so their render hooks have access
      // to system methods and private state. The shared panel owns placement.
      try {
        this.tabs[id]=this.createTab(id,CONFIG.ui[id] ?? Application);
      } catch (error) {
        Hooks.onError('加载侧栏 '+id,error);
        this.tabs[id]=this.createTab(id,Application);
      }
      ui[id]=this.tabs[id];
      if (!labels[id]) continue;
      const button=action(labels[id],()=>this.changeTab(id));
      Object.assign(button.dataset,{tab:id,group:'primary',action:'tab'});
      (id==='actors' || id==='chat' ? this.nav : this.directories).append(button);
    }
    this.toggle=action('',()=>this.toggleExpanded());
    this.toggle.id='sidebar-toggle';
    this.toggle.setAttribute('aria-controls',this.element.id);
    document.querySelector('#map-actions').append(this.toggle);
    this.updateToggle();
  }
  createTab(id,Tab) {
    const app=new Tab({id});
    app.element=this.panel;
    app.render=()=>{
      this.changeTab(id);
      return app;
    };
    if (!('tabName' in app)) app.tabName=id;
    if (!('isPopout' in app)) app.isPopout=false;
    if (!('collection' in app)) Object.defineProperty(app,'collection',{get:()=>game[collections[id] ?? id]});
    if (id==='combat' && !('viewed' in app)) Object.defineProperty(app,'viewed',{get:()=>game.combat});
    return app;
  }
  get activeTab() { return this.tabGroups.primary; }
  get expanded() { return !this.element.inert; }
  expand() { this.toggleExpanded(true); }
  collapse() { this.toggleExpanded(false); }
  toggleExpanded(expanded=!this.expanded) {
    if (this.expanded===expanded) return;
    if (!expanded && this.element.contains(document.activeElement)) this.toggle.focus();
    this.element.inert=!expanded;
    this.element.parentElement.classList.toggle('sidebar-collapsed',!expanded);
    this.updateToggle();
    Hooks.callAll('collapseSidebar',this,!expanded);
  }
  updateToggle() {
    this.toggle.title=this.expanded ? '收起侧栏' : '展开侧栏';
    this.toggle.setAttribute('aria-label',this.toggle.title);
    this.toggle.setAttribute('aria-expanded',String(this.expanded));
  }
  activateTab(tab) { this.changeTab(tab); }
  changeTab(tab,group='primary') {
    if (group!=='primary' || !this.tabs[tab]) return;
    const changed=tab!==this.activeTab;
    if (tab!=='combat' && canvas.spells.aim && !canvas.spells.busy) {
      canvas.spells.clear();
      canvas.paint();
    }
    if (canvas.investigation.placing) {
      canvas.investigation.stopPlacement();
      canvas.paint();
    }
    this.tabGroups.primary=tab;
    this.expand();
    this.refresh(true);
    if (changed) Hooks.callAll('changeSidebarTab',this.tabs[tab]);
  }
  refresh(switched=false) {
    const tab=this.activeTab;
    const page=sections.includes(tab) ? 'compendium' : tab;
    const panel=this.panel;
    const scroll=panel.scrollTop;
    this.element.dataset.page=page;
    for (const button of this.element.querySelectorAll('#tabs [data-tab], #directories [data-tab]')) {
      const active=button.dataset.tab===page;
      button.setAttribute('aria-pressed',String(active));
    }
    this.nav.querySelector('[aria-controls="directories"]')?.setAttribute('aria-pressed',String(!this.nav.querySelector('[data-tab][aria-pressed=true]')));
    panel.replaceChildren();
    this.views[page](panel);
    if (directories[tab]) {
      const app=this.tabs[tab];
      const context=tab==='combat' ? {combat:app.viewed} : {};
      Hooks.callAll('render'+directories[tab],app,panel,context,{});
    }
    if (tab!=='chat') panel.scrollTop=switched ? 0 : scroll;
    if (!switched) return;
    panel.querySelector(`[data-directory="${tab}"]`)?.scrollIntoView({block:'start'});
    panel.classList.remove('switching');
    requestAnimationFrame(()=>panel.classList.add('switching'));
  }
}
