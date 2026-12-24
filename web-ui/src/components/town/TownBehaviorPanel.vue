<template>
  <TownPaperPanel :open="open" fade :title="view && !view.upgrade ? '小镇生活' : '升级小镇生活'"
    :kicker="view?.mapName || '邻舍小镇'" :busy="!!busy" @close="close">
    <div class="life-book" data-theme="warm">
      <p v-if="!view && busy" class="book-note" role="status">正在查看街上的去处…</p>
      <p v-if="error" class="book-error" role="alert">{{ error }}</p>
      <template v-if="view">
        <div class="book-line">
          <strong>{{ view.worldName || '本地生活' }}</strong>
          <span>{{ view.people.length }} 位居民 · {{ activeCount }} 处活动地点</span>
        </div>
        <p v-if="view.preview" class="book-note" role="status">这是待确认的建议，已保留手动调整。</p>
        <p v-else-if="view.upgrade" class="book-note">保留原有地图、美术和居民进度，在本地补齐人生规则和邀约，找回有记录的往来。</p>
        <p v-else-if="view.stale" class="book-note">小镇有了变化。新地点已按用途补齐，保存后生效。</p>

        <linshe-tabs v-model="tab" class="book-tabs" :options="tabs" size="sm" />
        <Transition name="life-page" mode="out-in">
          <div :key="tab" class="book-page">
            <template v-if="tab === 'customs'">
              <template v-if="!view.preview && !dirty">
                <div v-for="note in live?.invitations" :key="note.eventId" class="book-entry">
                  <img v-if="note.avatar" :src="note.avatar" class="book-face" alt="">
                  <div class="book-copy">
                    <strong>{{ note.name }}捎来口信 · {{ note.title }}</strong>
                    <span>{{ note.scene }}</span>
                    <small>{{ note.label }} · {{ note.place }}</small>
                  </div>
                  <linshe-button size="sm" @click="$emit('story', note.eventId)">读口信</linshe-button>
                </div>
                <div v-for="person in appointments" :key="person.agentKey" class="book-entry">
                  <img v-if="portrait(person)" :src="portrait(person)" class="book-face" alt="">
                  <div class="book-copy">
                    <strong>与{{ person.displayName }}的约定</strong>
                    <span>{{ person.life.appointment.name }} · {{ person.life.appointment.label }}</span>
                    <small>{{ person.life.appointment.delayed ? '稍后再约 · ' + person.life.appointment.delayed : person.life.appointment.ready ? '正在等你' : person.activityText }}</small>
                  </div>
                  <linshe-button size="sm" :disabled="!!person.life.appointment.delayed" @click="$emit('meet', person.life.appointment.eventId)">赴约</linshe-button>
                </div>
              </template>
              <template v-if="live && moments.length && !urgent.length">
                <h3>此刻</h3>
                <div v-for="agent in moments" :key="agent.agentKey" class="book-entry">
                  <img v-if="portrait(agent)" :src="portrait(agent)" alt="" class="book-face">
                  <div class="book-copy"><strong>{{ agent.displayName }}</strong><span>{{ agent.activityText }}</span></div>
                  <span class="book-reason">{{ agent.life.reason }}</span>
                  <linshe-button v-if="!dirty" variant="link" size="sm" @click="$emit('locate', agent.agentKey)">去看看</linshe-button>
                </div>
              </template>
              <template v-if="live && urgent.length">
                <h3>想去的地方</h3>
                <div v-for="item in urgent" :key="item.person.agentKey" class="book-entry">
                  <img v-if="portrait(item.person)" :src="portrait(item.person)" class="book-face" alt="">
                  <div class="book-copy"><strong>{{ item.person.displayName }} · {{ item.need.name }} {{ item.need.value }}</strong>
                    <span>{{ item.need.wait ? item.need.wait + ' · ' : '' }}{{ item.need.place }} · {{ item.need.label }}</span>
                  </div>
                  <linshe-button size="sm" variant="link" @click="$emit('locate', item.person.agentKey)">去看看</linshe-button>
                </div>
              </template>
              <h3 v-if="view.worldNeeds.length">在这里生活</h3>
              <TownWorldNeeds :view="view" :images="images" :busy="!!busy" @update="updateNeed" @add="addNeed" />
              <h3 v-if="view.customs.length">当地习俗</h3>
              <div v-for="custom in view.customs" :key="custom.when + custom.action" class="book-entry">
                <span class="book-stamp">{{ view.choices.periods[custom.when] }}</span>
                <div class="book-copy"><strong>{{ custom.name }} · {{ view.choices.rites[custom.style] }}</strong>
                  <span>{{ customExample(custom) }}</span>
                </div>
              </div>
              <div v-for="group in view.groups.filter(g => !view.worldNeeds.some(n => n.group === g.name))" :key="group.name" class="book-entry">
                <span class="book-stamp">{{ view.choices.rhythms[group.rhythm] }}</span>
                <div class="book-copy"><strong>{{ group.name }}</strong>
                  <span>{{ group.favorite ? '偏爱' + actionName(group.favorite) : '各有爱好' }}{{ group.avoid ? '，很少' + actionName(group.avoid) : '' }}</span>
                </div>
              </div>
              <template v-if="!view.customs.length && !view.groups.length && !view.worldNeeds.length">
                <h3>街坊的日常</h3>
                <p v-if="!examples.length" class="book-note">还没有可用的去处。可以在「去处」里为现有物件指定活动。</p>
                <div v-for="s in examples" :key="s.key" class="book-entry">
                  <img v-if="art(s)" :src="art(s)" alt="" class="book-art">
                  <div class="book-copy"><strong>{{ s.name }}</strong>
                    <span>{{ s.rule.label }} · {{ s.rule.minutes }} 分钟</span>
                  </div>
                </div>
              </template>
              <p v-for="note in view.warnings" :key="note" class="book-note">{{ note }}</p>
            </template>

            <template v-else-if="tab === 'paths' && paths">
              <template v-if="wishes.length">
                <div class="book-line">
                  <h3>人生愿望</h3>
                  <linshe-button v-if="wishes.length > 3" size="sm" variant="link" @click="tab = 'people'">全部居民</linshe-button>
                </div>
                <div v-for="{ person, wish } in wishes.slice(0, 3)" :key="person.key" class="book-entry">
                  <img v-if="portrait(person)" :src="portrait(person)" class="book-face" alt="">
                  <div class="book-copy">
                    <strong>{{ person.name }} · {{ wish.name }}</strong>
                    <span v-if="wish.target">{{ wish.task }} · {{ wish.progress }}/{{ wish.target }} {{ wish.unit }}</span>
                    <span v-else-if="wish.fallback && wish.kind !== wish.fallback">遇阻后 · {{ view.choices.wishes[wish.fallback] }}</span>
                    <small v-if="wish.memory">{{ wish.memory.success ? '如愿' : '搁下' }} · {{ wish.memory.name }}</small>
                  </div>
                  <linshe-button v-if="live && agentFor(person)" variant="link" size="sm" @click="$emit('locate', person.agentKey)">去看看</linshe-button>
                </div>
              </template>
              <template v-if="chapters.length">
                <h3>人生大事</h3>
                <div v-for="item in chapters" :key="item.source" class="book-entry">
                  <div class="book-pair">
                    <img v-for="person in faces(item)" :key="person.agentKey" :src="portrait(person)" class="book-face" alt="">
                  </div>
                  <div class="book-copy"><strong>{{ item.text }}</strong><span>{{ when(item.at) }}</span></div>
                  <linshe-button v-if="item.agentKey" variant="link" size="sm" @click="$emit('locate', item.agentKey)">去看看</linshe-button>
                </div>
              </template>
              <div v-if="view.invitations" class="book-line">
                <h3>居民邀约</h3>
                <linshe-button variant="link" size="sm" :disabled="!!busy" :aria-expanded="editingInvites"
                  @click="editingInvites = !editingInvites">{{ editingInvites ? '收起调整' : '调整习俗' }}</linshe-button>
              </div>
              <template v-for="(rule, key) in view.invitations" :key="key">
                <div class="book-entry">
                  <span class="book-stamp">{{ view.choices.invitations[key].label }}</span>
                  <div class="book-copy">
                    <strong>{{ rule.name }}</strong>
                    <span v-if="rule.blocked">依本地习俗，暂不相邀</span>
                    <span v-else-if="!rule.enabled">暂不相邀</span>
                    <span v-else-if="!editingInvites">{{ invitationPeriods[rule.when] }}<template v-if="rule.placeKey"> · {{ siteName(rule.placeKey) }}</template> · 优先{{ view.choices.invitations[key].options[rule.prefer] }}</span>
                  </div>
                  <linshe-switch :model-value="rule.enabled" :disabled="rule.blocked || !!busy" :aria-label="view.choices.invitations[key].label"
                    @update:model-value="editCustomRule(rule, { enabled: $event })" />
                </div>
                <Transition name="life-page">
                  <div v-if="editingInvites && rule.enabled" class="book-edit">
                    <linshe-select size="sm" :model-value="rule.when" :options="options(invitationPeriods)" :disabled="!!busy || rule.timeFixed"
                      :aria-label="rule.name + '的邀请时段'" @update:model-value="editCustomRule(rule, { when: $event })" />
                    <linshe-select size="sm" :model-value="rule.prefer" :options="options(view.choices.invitations[key].options)" :disabled="!!busy"
                      :aria-label="rule.name + '优先帮法'" @update:model-value="editCustomRule(rule, { prefer: $event })" />
                    <linshe-select class="book-whole" size="sm" :model-value="rule.placeKey" :options="meetingPlaces" :disabled="!!busy || rule.siteFixed"
                      :aria-label="rule.name + '会面地点'" @update:model-value="editCustomRule(rule, { placeKey: $event })" />
                  </div>
                </Transition>
              </template>
              <div class="book-line">
                <h3>同一屋檐下</h3>
                <linshe-button variant="link" size="sm" :disabled="!!busy" :aria-expanded="editingPaths"
                  @click="editingPaths = !editingPaths">{{ editingPaths ? '收起调整' : '调整规则' }}</linshe-button>
              </div>
              <div class="book-entry">
                <img v-if="homeRule.bond !== 'private' && homeArt" :src="homeArt" class="book-art" alt="">
                <div class="book-copy">
                  <strong>{{ homeRule.name }} · {{ view.choices.bonds[homeRule.bond] }}</strong>
                  <span v-if="homeRule.bond !== 'private'">{{ homeSite ? homeSite.name : '有空位的住宅' }} · {{ view.choices.homeTimes[homeRule.time] }} · {{ homeRule.label }}</span>
                  <template v-if="familyRule && homeRule.bond !== 'private' && availableHomes.length">
                    <span>{{ view.choices.sharing[familyRule.sharing] }} · {{ view.choices.duties[familyRule.chores] }} · {{ familyRule.project }}</span>
                    <span>{{ familyRule.duty }}、{{ familyRule.other }} · 改善后相聚多恢复{{ view.choices.pressure[familyRule.benefit] }}</span>
                  </template>
                  <span v-if="homeRule.bond !== 'private' && !availableHomes.length">暂时没有可供两人同住的住宅。</span>
                </div>
              </div>
              <Transition name="life-page">
                <div v-if="editingPaths" class="book-edit">
                  <linshe-select :model-value="homeRule.bond" :options="options(view.choices.bonds)" aria-label="同住条件"
                    :disabled="!!busy || paths.locks?.bond" size="sm" @update:model-value="editPath(homeRule, { bond: $event })" />
                  <template v-if="homeRule.bond !== 'private'">
                    <linshe-select :model-value="homeRule.homeKey" :options="homeOptions" aria-label="共同住处"
                      :disabled="!!busy" size="sm" @update:model-value="editPath(homeRule, { homeKey: $event })" />
                    <linshe-select :model-value="homeRule.time" :options="options(view.choices.homeTimes)" aria-label="相聚时段"
                      :disabled="!!busy || paths.locks?.time" size="sm" @update:model-value="editPath(homeRule, { time: $event })" />
                    <linshe-select :model-value="homeRule.action" :options="options(view.choices.atHome)" aria-label="共同活动"
                      :disabled="!!busy" size="sm" @update:model-value="editPath(homeRule, { action: $event, label: view.choices.atHome[$event] })" />
                    <linshe-input class="book-whole" size="sm" :model-value="homeRule.label" :disabled="!!busy" :maxlength="20"
                      aria-label="活动名称" @update:model-value="editPath(homeRule, { label: $event })" />
                    <template v-if="familyRule">
                      <linshe-select size="sm" :model-value="familyRule.sharing" :options="options(view.choices.sharing)" aria-label="家庭开支"
                        :disabled="!!busy || rules.locks.sharing" @update:model-value="editRule(familyRule, { sharing: $event })" />
                      <linshe-select size="sm" :model-value="familyRule.chores" :options="options(view.choices.duties)" aria-label="家务分工"
                        :disabled="!!busy || rules.locks.chores" @update:model-value="editRule(familyRule, { chores: $event })" />
                      <linshe-input v-for="field in ['duty', 'other', 'project']" :key="field" size="sm" :maxlength="16" :model-value="familyRule[field]"
                        :disabled="!!busy" :aria-label="field === 'project' ? '住宅改善' : '家务内容'" @update:model-value="editRule(familyRule, { [field]: $event })" />
                      <linshe-select size="sm" :model-value="familyRule.benefit" :options="options(view.choices.pressure)" aria-label="改善住宅的效果"
                        :disabled="!!busy" @update:model-value="editRule(familyRule, { benefit: $event })" />
                    </template>
                  </template>
                </div>
              </Transition>
              <div v-for="a in households" :key="a.agentKey" class="book-entry">
                <div class="book-pair">
                  <img v-for="p in houseFaces(a)" :key="p.agentKey" :src="portrait(p)" class="book-face" alt="">
                </div>
                <div class="book-copy">
                  <strong>{{ a.displayName }}和{{ a.life.household.peer }}</strong>
                  <span>{{ a.life.home }} · {{ a.life.household.tension ? '最近闹了点别扭' : a.life.household.action }}</span>
                  <template v-if="a.life.household.family">
                    <span>{{ a.displayName }}{{ a.life.household.family.duty }} · {{ a.life.household.peer }}{{ agentFor(a.life.household)?.life?.household?.family?.duty }}</span>
                    <small>{{ familyProgress(a.life.household.family) }}</small>
                    <small v-if="a.life.household.family.welcomed">暖房祝福 · 相聚时更放松</small>
                  </template>
                </div>
                <linshe-button variant="link" size="sm" @click="$emit('locate', a.agentKey)">去看看</linshe-button>
              </div>

              <h3>日常花销 · {{ view.choices.reserves[living.reserve] }}</h3>
              <div v-for="row in habits" :key="row.mode" class="book-entry">
                <span class="book-stamp">{{ row.title }}</span>
                <div class="book-copy"><strong>{{ row.label }}</strong>
                  <span>{{ row.people.length ? row.people.join('、') : row.hint }}</span>
                </div>
              </div>
              <Transition name="life-page">
                <div v-if="editingPaths" class="book-edit">
                  <linshe-select size="sm" class="book-whole" :options="options(view.choices.reserves)" :model-value="living.reserve"
                    :disabled="!!busy || paths.locks?.reserve" aria-label="储备习惯" @update:model-value="editPath(living, { reserve: $event })" />
                  <template v-for="row in habits" :key="row.mode">
                    <linshe-input size="sm" :model-value="row.label" :disabled="!!busy" :maxlength="16" :aria-label="row.title + '时的习惯'"
                      @update:model-value="editPath(living, { [row.mode + 'Name']: $event })" />
                    <linshe-select size="sm" :model-value="living[row.mode + 'Action']" :options="activityOptions"
                      :disabled="!!busy || !activityOptions.length" :aria-label="row.title + '时的去处'" @update:model-value="editHabit(row, $event)" />
                  </template>
                </div>
              </Transition>

              <h3>镇上的行当</h3>
              <p v-if="!paths.careers.length" class="book-note">镇上暂时还没有营业地点。</p>
              <template v-for="c in paths.careers" :key="c.key">
                <div class="book-entry">
                  <img v-if="venueArt(c)" :src="venueArt(c)" class="book-art" alt="" loading="lazy">
                  <div class="book-copy">
                    <strong>{{ siteName(c.key) }} · {{ view.choices.skills[c.skill] }}</strong>
                    <span>{{ c.entry }} → {{ c.skilled }} → {{ c.master }}</span>
                    <small>{{ c.group ? '只传给' + c.group : view.choices.access[c.access] }}</small>
                    <div v-if="live" class="book-workers">
                      <linshe-button v-for="p in workers(c)" :key="p.agentKey" variant="link" size="sm"
                        @click="$emit('locate', p.agentKey)">{{ p.displayName }} · {{ p.life.career.title }} · {{ p.life.career.days }} 天</linshe-button>
                    </div>
                  </div>
                </div>
                <Transition name="life-page">
                  <div v-if="editingPaths" class="book-edit">
                    <linshe-select size="sm" :model-value="c.skill" :options="options(view.choices.skills)" :disabled="!!busy"
                      :aria-label="siteName(c.key) + '的本领'" @update:model-value="editPath(c, { skill: $event })" />
                    <linshe-select size="sm" :model-value="c.access" :options="accessOptions" :disabled="!!busy || paths.locks?.careers.includes(c.key)"
                      :aria-label="siteName(c.key) + '的入行条件'" @update:model-value="editAccess(c, $event)" />
                    <linshe-select v-if="c.access === 'group'" size="sm" class="book-whole" :model-value="c.group" :options="groupOptions.slice(1)"
                      :disabled="!!busy || paths.locks?.careers.includes(c.key)" :aria-label="siteName(c.key) + '的传艺群体'" @update:model-value="editPath(c, { group: $event })" />
                    <div class="book-titles book-whole">
                      <linshe-input v-for="(label, key) in titles" :key="key" size="sm" :aria-label="siteName(c.key) + label" :model-value="c[key]"
                        :disabled="!!busy || paths.locks?.titles.includes(c.key)" :maxlength="16" @update:model-value="editPath(c, { [key]: $event })" />
                    </div>
                  </div>
                </Transition>
              </template>
            </template>

            <template v-else-if="tab === 'social'">
              <template v-if="memoryRule">
                <div class="book-line">
                  <h3>{{ memoryRule.name }}</h3>
                  <linshe-button variant="link" size="sm" :disabled="!!busy" :aria-expanded="editingMemory"
                    @click="editingMemory = !editingMemory">{{ editingMemory ? '收起调整' : '调整人情规矩' }}</linshe-button>
                </div>
                <Transition name="life-page" mode="out-in">
                  <div v-if="editingMemory" class="book-edit">
                    <linshe-select v-for="field in memoryFields" :key="field.key" size="sm"
                      :class="{ 'book-whole': field.key === 'sharing' }" :aria-label="field.label"
                      :disabled="!!busy || memoryRule.locks[field.key]" :model-value="memoryRule[field.key]"
                      :options="options(view.choices[field.source])" @update:model-value="editCustomRule(memoryRule, { [field.key]: $event })" />
                  </div>
                  <div v-else class="book-copy">
                    <strong>最看重{{ view.choices.memoryValues[memoryRule.value] }}</strong>
                    <span>{{ view.choices.memoryVoices[memoryRule.voice] }} · {{ view.choices.memorySharing[memoryRule.sharing] }}</span>
                  </div>
                </Transition>
                <p v-if="memoryRule.privateLife" class="book-note">家事不外传。</p>
              </template>
              <template v-if="live">
                <h3 v-if="remembered.length">和你有关</h3>
                <div v-for="person in remembered" :key="person.agentKey" class="book-entry">
                  <img v-if="portrait(person)" :src="portrait(person)" class="book-face" alt="">
                  <div class="book-copy">
                    <strong>{{ person.displayName }} · {{ person.life.memory.attitude }}</strong>
                    <span>「{{ person.life.memory.text }}」</span>
                  </div>
                  <linshe-button size="sm" variant="link" @click="$emit('locate', person.agentKey)">去看看</linshe-button>
                </div>
                <h3 v-if="socialNews.length">街头见闻</h3>
                <div v-for="item in socialNews" :key="item.source" class="book-entry">
                  <div class="book-pair">
                    <img v-for="person in faces(item)" :key="person.agentKey" :src="portrait(person)" class="book-face" alt="">
                  </div>
                  <div class="book-copy"><strong>{{ item.text }}</strong><span>{{ when(item.at) }}</span></div>
                </div>
                <p v-if="!socialNews.length" class="book-note">街坊们还没碰上面。等他们结伴出门，再来听听近况吧。</p>
                <h3 v-if="socialPeople.length">最近来往</h3>
                <div v-for="person in socialPeople" :key="person.agentKey" class="book-entry">
                  <img v-if="portrait(person)" :src="portrait(person)" class="book-face" alt="">
                  <div class="book-copy">
                    <strong>{{ person.displayName }}</strong>
                    <span v-for="tie in person.life.ties.slice(0, 3)" :key="tie.actorId">{{ tie.name }} · {{ tie.label }}</span>
                  </div>
                  <linshe-button size="sm" variant="link" @click="$emit('locate', person.agentKey)">去看看</linshe-button>
                </div>
              </template>
              <p v-else class="book-note">居民相遇后会慢慢熟络。结伴、传艺或切磋，都能改变彼此的关系。</p>
              <div v-if="!live" class="book-entry">
                <div class="book-copy">
                  <strong v-for="c in view.customs" :key="c.name">{{ c.name }} · {{ view.choices.rites[c.style] }}</strong>
                </div>
              </div>
            </template>

            <template v-else-if="tab === 'trade'">
              <template v-if="townRule">
                <div class="book-line">
                  <h3>{{ market?.label || townRule.charter }}</h3>
                  <linshe-button size="sm" variant="link" :aria-expanded="editingTrade" :disabled="!!busy"
                    @click="editingTrade = !editingTrade">{{ editingTrade ? '收起调整' : '调整行规' }}</linshe-button>
                </div>
                <div v-if="market" class="book-line">
                  <strong>{{ market.sector ? market.sector + '最活跃' : townRule.charter }}</strong>
                  <span>{{ market.expanded }} 家扩张 · {{ market.strained }} 家吃紧 · {{ market.closed }} 家歇业</span>
                </div>
                <p v-if="market && market.mood !== 'steady'" class="book-note">{{ market.effect }}</p>
                <p class="book-note">{{ market?.sector ? townRule.charter + ' · ' : '' }}{{ view.choices.growth[townRule.growth] }} · {{ view.choices.succession[townRule.succession] }}</p>
                <Transition name="life-page">
                  <div v-if="editingTrade" class="book-edit">
                    <linshe-input class="book-whole" size="sm" :model-value="townRule.charter" :maxlength="16" aria-label="行规名称"
                      :disabled="!!busy" @update:model-value="editRule(townRule, { charter: $event })" />
                    <linshe-select size="sm" :options="options(view.choices.growth)" :model-value="townRule.growth" aria-label="扩张条件"
                      :disabled="!!busy || rules.locks.growth" @update:model-value="editRule(townRule, { growth: $event })" />
                    <linshe-select size="sm" :options="options(view.choices.succession)" :model-value="townRule.succession" aria-label="接班条件"
                      :disabled="!!busy || rules.locks.succession" @update:model-value="editRule(townRule, { succession: $event })" />
                  </div>
                </Transition>
              </template>
              <h3>{{ view.industry.material }} → {{ view.industry.product }}</h3>
              <div v-if="industry" class="book-supply">
                <div><strong>{{ industry.supply }}</strong> 原料</div>
                <span aria-hidden="true">→</span>
                <div><strong>{{ industry.made }}</strong> 成品</div>
                <span aria-hidden="true">→</span>
                <div><strong>{{ industry.shelves }}</strong> 在售</div>
              </div>
              <p v-if="!venues.length" class="book-note">本镇还没有可参与生产或售卖的店铺。</p>
              <template v-else>
                <p v-if="!industry" class="book-note">居民到岗后备料、制作。店铺向工坊进货，居民用自己的金币购买。</p>
                <p v-else class="book-note">每份原料 {{ industry.prices.raw }} 金币，成品进价 {{ industry.prices.wholesale }} 金币，零售 {{ industry.prices.retail }} 金币。</p>
                <p v-if="missing.length" class="book-note">还缺{{ missing.join('、') }}，先做镇上能做的生意。</p>
                <p v-else-if="industry && !industry.supply && !industry.made && !industry.shelves" class="book-note">下一批原料要等人到岗。也可以点居民发出邀请，在奇遇里约好一起备料。</p>
                <h3>沿街店铺</h3>
                <div v-for="v in venues" :key="v.key" class="book-entry">
                  <img v-if="venueArt(v)" :src="venueArt(v)" class="book-art" alt="" loading="lazy">
                  <div class="book-copy"><strong>{{ v.name }} · {{ v.role }}</strong>
                    <small v-if="v.promoted">街坊正帮忙宣传</small>
                    <small v-else-if="v.listing">{{ v.listing }}</small>
                    <template v-if="v.business">
                      <span>{{ v.business.owner ? v.business.owner + '打理' : v.business.vacant ? '等待接班' : '暂无主理人' }}<template v-if="v.business.days"> · 近 {{ v.business.days }} 个营业日 {{ v.business.orders }} 笔进账</template></span>
                      <span v-if="v.business.net != null">上个营业日收支 {{ v.business.net > 0 ? '+' : '' }}{{ v.business.net }} 金币</span>
                      <span v-if="v.business.reason">{{ v.business.status === 'expanded' && v.business.net < 0 ? '此前' : '' }}{{ v.business.reason }}</span>
                      <small v-if="v.business.apprentice">{{ v.business.apprentice }}正打算来学艺</small>
                      <small v-else-if="v.business.status === 'closed' && v.business.owner">街坊回访 {{ v.business.backing }}/2 天 · 可约居民在奇遇里帮忙复业</small>
                    </template>
                    <span v-if="industry">{{ v.kind === 'supplier' ? view.industry.material + ' × ' + v.raw : view.industry.product + ' × ' + v.goods }}<template v-if="v.available != null"> · {{ v.available }} 金币</template></span>
                    <div v-if="live" class="book-workers">
                      <linshe-button v-for="person in workers(v)" :key="person.agentKey" variant="link" size="sm"
                        @click="$emit('locate', person.agentKey)">找{{ person.displayName }} · {{ person.life.career.title }}</linshe-button>
                    </div>
                  </div>
                  <div v-if="v.state" class="book-store">
                    <span class="book-stamp">{{ v.business?.status && v.business.status !== 'steady' ? v.business.label : v.state }}</span>
                    <small v-if="v.business && ['expanded', 'strained'].includes(v.business.status)">{{ v.role === '售卖' ? '备货' : '仓容' }} {{ v.capacity }} 份</small>
                  </div>
                </div>
                <h3 v-if="tradeNews.length">街市消息</h3>
                <div v-for="item in tradeNews" :key="item.source" class="book-entry">
                  <div class="book-copy"><span>{{ item.text }}</span></div><small class="book-reason">{{ when(item.at) }}</small>
                </div>
              </template>
            </template>

            <template v-else-if="tab === 'places'">
              <div v-for="s in view.sites" :key="s.key" class="book-entry">
                <img v-if="art(s)" :src="art(s)" loading="lazy" alt="" class="book-art">
                <div class="book-copy">
                  <strong>{{ s.name }}<small v-if="s.count > 1"> × {{ s.count }}</small></strong>
                  <span>{{ s.rule.label }}<template v-if="active(s)"> · {{ s.rule.minutes }} 分钟 · {{ s.rule.seats }} 人</template></span>
                  <span v-if="s.feature">店内特色 · {{ s.feature }}</span>
                  <small v-if="s.changed || s.manual">{{ s.manual ? '手动指定' : '新建议' }}</small>
                </div>
                <linshe-select v-if="!s.isHome" class="book-select" size="sm" :disabled="!!busy"
                  :aria-label="s.name + '的活动'" :model-value="s.rule.action"
                  :options="s.canLive ? placeOptions : publicOptions" @update:model-value="changeSite(s, $event)" />
              </div>
              <p v-if="!view.sites.length" class="book-note">这张地图还没有建筑或道具。</p>
            </template>

            <template v-else>
              <div v-for="p in view.people" :key="p.key" class="book-entry">
                <img v-if="portrait(p)" :src="portrait(p)" alt="" class="book-face" loading="lazy">
                <div class="book-copy">
                  <strong>{{ p.name }}<small v-if="p.job || currentLife(p)?.career"> · {{ currentLife(p)?.career?.title || p.job }}</small>
                    <linshe-button v-if="view.revision && !view.preview && !dirty && agentFor(p)" variant="link" size="sm"
                      :aria-label="'在地图上找到' + p.name" @click="$emit('locate', agentFor(p).agentKey)">定位</linshe-button>
                  </strong>
                  <span>{{ [p.profile.group, view.choices.motives[p.profile.motive], currentLife(p)?.home || p.home || '未分配住宅'].filter(Boolean).join(' · ') }}</span>
                  <span v-if="p.workplace || currentLife(p)?.career">在{{ currentLife(p)?.career?.workplace || p.workplace }}工作</span>
                  <span v-if="wishFor(p)?.name">心愿 · {{ wishFor(p).name }}<template v-if="wishFor(p).target"> · {{ wishFor(p).progress }}/{{ wishFor(p).target }} {{ wishFor(p).unit }}</template></span>
                  <span v-if="currentLife(p)?.household">和{{ currentLife(p).household.peer }}同住</span>
                  <span v-for="n in (live ? agentFor(p)?.life?.conditions : [])" :key="n.group">
                    {{ n.name }} {{ n.value }}{{ n.wait ? ' · ' + n.wait + '补充' : '' }}{{ n.stress ? ' · 消耗加快' : '' }}{{ n.taboo ? ' · ' + n.taboo : '' }}
                  </span>
                  <small v-if="p.changed || p.manual">{{ p.manual ? '手动指定' : '新建议' }}</small>
                </div>
                <div class="book-select book-person">
                  <linshe-select v-if="view.groups.length" size="sm" :disabled="!!busy" :aria-label="p.name + '的群体'"
                    :model-value="p.profile.group" :options="groupOptions" @update:model-value="changeGroup(p, $event)" />
                  <linshe-select :disabled="!!busy" size="sm" :aria-label="p.name + '的爱好'"
                    :model-value="p.profile.favorite" :options="favoriteOptions" @update:model-value="changeFavorite(p, $event)" />
                </div>
              </div>
              <p v-if="!view.people.length" class="book-note">还没有居民入住。</p>
            </template>
          </div>
        </Transition>
      </template>
    </div>
    <template #footer>
      <div class="book-actions" data-theme="warm">
        <linshe-button v-if="!view || error" variant="secondary" size="sm" :disabled="!!busy" @click="load">重新读取</linshe-button>
        <linshe-button v-if="view?.preview" variant="secondary" size="sm" :disabled="!!busy" @click="discard">放弃建议</linshe-button>
        <linshe-button v-else-if="view?.hasWorld && aiEnabled" size="sm" variant="secondary" :disabled="!!busy || dirty" :loading="busy === 'suggest'"
          @click="suggest">AI 细化 · 1 次</linshe-button>
        <linshe-button v-else-if="view?.hasWorld && canEnable" variant="link" size="sm" :disabled="!!busy" @click="$emit('settings')">AI 设置</linshe-button>
        <linshe-button v-if="view && (view.upgrade || dirty || view.preview || view.stale)" size="sm" variant="primary"
          :disabled="!!busy" :loading="busy === 'save'" @click="apply">{{ view.preview ? '采用建议' : view.upgrade ? '直接升级' : '保存规则' }}</linshe-button>
        <linshe-button v-else-if="view" size="sm" variant="primary" :disabled="!!busy" @click="close">回到小镇</linshe-button>
      </div>
    </template>
  </TownPaperPanel>
</template>

<script setup>
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import TownPaperPanel from './TownPaperPanel.vue'
import TownWorldNeeds from './TownWorldNeeds.vue'
import LinsheSwitch from '../ui/LinsheSwitch.vue'
import LinsheTabs from '../ui/LinsheTabs.vue'
import LinsheButton from '../ui/LinsheButton.vue'
import LinsheSelect from '../ui/LinsheSelect.vue'
import LinsheInput from '../ui/LinsheInput.vue'
import { getTownBehavior, fetchTownSettings, saveTownBehavior, suggestTownBehavior } from '../../api/index.js'
import { assetUrl } from '../../town/renderers/TownSceneAdapter.js'

const props = defineProps({ open: Boolean, mapId: Number, agents: Array, assets: Array, localLife: Object })
const emit = defineEmits(['close', 'saved', 'settings', 'locate', 'meet', 'story'])
const view = ref(null), error = ref(''), tab = ref('customs'), busy = ref(''), dirty = ref(false)
const aiEnabled = ref(false), canEnable = ref(false)
const tabs = [{ label: '风俗', value: 'customs' }, { label: '人生', value: 'paths' }, { label: '人情', value: 'social' }, { label: '生意', value: 'trade' },
  { label: '去处', value: 'places' }, { label: '居民', value: 'people' }]
const active = s => !['home', 'none'].includes(s.rule.action)
const activeCount = computed(() => (view.value?.sites || []).filter(active).reduce((n, s) => n + s.reachable, 0))
const examples = computed(() => view.value?.sites.filter(active).slice(0, 4) || [])
const appointments = computed(() => props.agents?.filter(a => a.life?.appointment) || [])
const moments = computed(() => props.agents?.filter(a => a.life?.reason).slice(0, 2) || [])
const images = computed(() => new Map(props.assets.map(asset => [asset.key, assetUrl(asset)])))
const art = s => images.value.get(s.assetKey)
const agentFor = p => props.agents.find(a => a.agentKey === (p.agentKey || p.key))
const portrait = p => {
  const person = agentFor(p)
  return person?.standingUrl || person?.avatarPath || person?.sprites?.down || null
}
const live = computed(() => !dirty.value && !view.value?.preview && !view.value?.upgrade && props.localLife)
const urgent = computed(() => props.agents.map(person => ({ person, need: person.life?.conditions?.find(n => n.low) }))
  .filter(row => row.need).sort((a, b) => a.need.value - b.need.value).slice(0, 3))
const remembered = computed(() => props.agents.filter(a => a.life?.memory)
  .sort((a, b) => b.life.memory.at - a.life.memory.at).slice(0, 4))
const memoryRule = computed(() => view.value?.playerMemory)
const memoryFields = [
  { key: 'value', label: '最看重的行为', source: 'memoryValues' },
  { key: 'voice', label: '表达谢意的方式', source: 'memoryVoices' },
  { key: 'sharing', label: '可以向谁提起', source: 'memorySharing' },
]
const socialPeople = computed(() => props.agents.filter(a => a.life?.ties?.length))
const socialNews = computed(() => live.value?.records?.filter(r => r.peerId).slice(0, 4) || [])
const tradeNews = computed(() => {
  const recent = live.value?.records || []
  const headline = (live.value?.milestones || []).find(r => ['shop', 'succession', 'home_upgrade'].includes(r.kind))
  const other = recent.filter(r => r.source !== headline?.source && ['sale', 'wage', 'unpaid', 'production', 'order', 'shortage', 'rally', 'support', 'listing'].includes(r.kind))
  return [headline, ...other].filter(Boolean).slice(0, 4)
})
const faces = item => [item.actorId, item.peerId].map(id => props.agents.find(a => a.actorId === id)).filter(a => a && portrait(a))
const when = ms => new Date(ms).toLocaleString('zh-CN', { month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false })
const industry = computed(() => live.value?.industry)
const venues = computed(() => industry.value?.venues || view.value.venues)
const missing = computed(() => ['备料', '制作', '售卖'].filter(r => !venues.value.some(v => v.role === r)))
const venueArt = v => images.value.get(view.value.sites.find(s => s.key === v.key)?.assetKey)
const paths = computed(() => view.value?.lifePaths)
const living = computed(() => paths.value?.livelihood)
const homeRule = computed(() => paths.value?.household)
const editingPaths = ref(false), editingTrade = ref(false), editingInvites = ref(false), editingMemory = ref(false)
const meetingPlaces = computed(() => [{ label: '由居民挑选地点', value: '' },
  ...view.value.sites.filter(s => !['home', 'none'].includes(s.rule.action))
    .map(s => ({ label: s.name + (s.reachable ? '' : '（暂不可达）'), value: s.key, disabled: !s.reachable }))])
const invitationPeriods = { any: '有空就约', morning: '清晨', day: '白天', evening: '傍晚', night: '夜里' }
function editCustomRule(rule, patch) {
  Object.assign(rule, patch, { manual: true })
  dirty.value = true
  error.value = ''
}
const rules = computed(() => view.value?.chapters)
const familyRule = computed(() => rules.value?.family)
const townRule = computed(() => rules.value?.town)
const market = computed(() => industry.value?.town)
const proposedWishes = computed(() => new Map((rules.value?.wishes || []).map(w => [w.key, w])))
const wishFor = p => live.value ? currentLife(p)?.wish : proposedWishes.value.get(p.key)
const wishes = computed(() => view.value.people.map(person => ({ person, wish: wishFor(person) }))
  .filter(r => r.wish?.name).sort((a,b) => (b.wish.progress || 0) - (a.wish.progress || 0)))
function familyProgress(f) {
  if (f.level >= f.max) return f.project + '已改好 · 相聚时多恢复' + f.benefit
  if (f.ready) return '准备买' + f.material + ' · ' + f.project
  const work = f.level ? '改进' : '筹建'
  return work + f.project + (f.cost ? ' · 共攒 ' + f.saved + '/' + f.cost + ' 金币' : ' · 一起动手')
    + ' · 分担家务 ' + Math.min(f.chores, f.otherChores) + ' 天' + (f.assisted ? ' · 工具已备好' : '')
}
function editRule(target, patch) {
  Object.assign(target, patch)
  rules.value.manual = dirty.value = true
  error.value = ''
}
const titles = { entry: '入行职称', skilled: '熟练职称', master: '精通职称' }
const options = source => Object.entries(source).map(([value, label]) => ({ label, value }))
const chapters = computed(() => live.value?.milestones?.slice(0, 6) || [])
const availableHomes = computed(() => view.value.sites.filter(s => s.rule.action === 'home' && s.rule.seats >= 2 && s.reachable))
const homeSite = computed(() => availableHomes.value.find(h => h.key === homeRule.value.homeKey))
const homeArt = computed(() => {
  const example = homeSite.value || availableHomes.value.find(h => /合住|共居|混居/.test(h.name)) || availableHomes.value[0]
  return example && art(example)
})
const homeOptions = computed(() => [{ value: '', label: '有空位的住宅' }, ...availableHomes.value.map(h => ({ value: h.key, label: h.name }))])
const siteName = key => view.value.sites.find(s => s.key === key)?.name || key
const households = computed(() => live.value ? props.agents.filter(a => a.life?.household &&
  (a.agentKey < a.life.household.agentKey || !props.agents.some(b => b.agentKey === a.life.household.agentKey))) : [])
const houseFaces = a => [a, agentFor(a.life.household)].filter(p => p && portrait(p))
const workers = v => props.agents.filter(a => a.life?.career?.venueKey === v.key)
const currentLife = p => live.value && agentFor(p)?.life
const habits = computed(() => [
  { mode: 'lean', title: '吃紧', hint: '优先在家吃饭，少买些日用品。' },
  { mode: 'prosper', title: '宽裕', hint: '留足饭钱后，可以更常去逛店。' },
].map(row => ({ ...row, label: living.value[row.mode + 'Name'],
  people: live.value ? props.agents.filter(a => a.life?.lifestyle?.mode === row.mode).map(a => a.displayName) : [] })))
const activityOptions = computed(() => publicOptions.value.filter(o => o.value !== 'none'
  && view.value.sites.some(s => s.rule.action === o.value && s.reachable)))
const accessOptions = computed(() => options(view.value.choices.access).filter(o => o.value !== 'group' || view.value.groups.length))
function editPath(target, patch) {
  Object.assign(target, patch)
  paths.value.manual = dirty.value = true
  error.value = ''
}
function editAccess(job, access) {
  editPath(job, { access, group: access === 'group' ? view.value.groups[0]?.name : '' })
}
function editHabit(row, action) {
  const name = view.value.sites.find(s => s.rule.action === action)?.rule.label || actionName(action)
  editPath(living.value, { [row.mode + 'Action']: action, [row.mode + 'Name']: name })
}
const groupOptions = computed(() => [{ label: '无群体', value: '' }, ...view.value.groups.map(g => ({ label: g.name, value: g.name }))])
const actionName = value => view.value?.choices.actions[value] || ''
const placeOptions = computed(() => Object.entries(view.value?.choices.actions || {}).map(([value, label]) => ({ label, value })))
const publicOptions = computed(() => placeOptions.value.filter(o => o.value !== 'home'))
const favoriteOptions = computed(() => [{ label: '随兴趣', value: '' }, ...publicOptions.value.filter(o => o.value !== 'none')])
function customExample(custom) {
  const matches = view.value.sites.filter(s => s.rule.action === custom.action)
  if (!matches.length) return '暂时没有合适的去处'
  const [site] = matches
  return site.name + ' · ' + site.rule.label + (matches.length > 1 ? ' 等 ' + matches.length + ' 处' : '')
}
function changeSite(s, value) {
  s.rule.action = value
  s.rule.label = actionName(value)
  s.manual = true
  dirty.value = true
}
function changeGroup(p, value) {
  p.profile.group = value
  p.profile.groupFixed = true
  p.manual = dirty.value = true
}
function updateNeed(n, patch) {
  Object.assign(n, patch, { manual: true })
  dirty.value = true
  error.value = ''
}
function addNeed(n) {
  if (!view.value.groups.some(g => g.name === n.group)) {
    view.value.groups.push({ name: n.group, favorite: n.restore, avoid: '', rhythm: 'regular' })
  }
  view.value.worldNeeds.push(n)
  dirty.value = true
}
function changeFavorite(p, value) {
  p.profile.favorite = value
  p.profile.motive = view.value.choices.actionMotives[value] || ''
  p.manual = true
  dirty.value = true
}
const version = () => ({ sourceHash: view.value.sourceHash, revision: view.value.revision })
let token = 0, controller, beforeSuggestion
function cancel() { ++token; controller?.abort(); controller = null }
function close() { if (busy.value !== 'save') emit('close') }
function discard() {
  view.value = beforeSuggestion
  dirty.value = false
  error.value = ''
}
async function load() {
  cancel()
  const request = token
  tab.value = 'customs'
  editingPaths.value = editingTrade.value = editingInvites.value = editingMemory.value = false
  view.value = null
  dirty.value = false
  error.value = ''
  busy.value = 'load'
  try {
    const [snapshot, config] = await Promise.all([getTownBehavior(props.mapId), fetchTownSettings().catch(() => null)])
    if (request !== token) return
    view.value = snapshot
    if (snapshot.schema >= 2 && snapshot.upgrade) tab.value = snapshot.schema === 5 ? 'social' : 'paths'
    canEnable.value = config?.aiAvailable === true
    aiEnabled.value = canEnable.value && config.aiEnabled
  } catch (err) { if (request === token) error.value = err.message }
  finally { if (request === token) busy.value = '' }
}
async function suggest() {
  if (busy.value || document.hidden) return
  const request = ++token
  busy.value = 'suggest'
  error.value = ''
  controller = new AbortController()
  try {
    const data = await suggestTownBehavior(props.mapId, version(), controller.signal)
    if (request !== token || !props.open) return
    beforeSuggestion = view.value
    view.value = data
    tab.value = 'customs'
  } catch (err) { if (request === token) error.value = err.message }
  finally { if (request === token) busy.value = '' }
}
async function apply() {
  if (busy.value) return
  const request = ++token
  busy.value = 'save'
  error.value = ''
  try {
    const { sites, people, customs, groups, upgrade, worldNeeds, industry, lifePaths } = view.value
    if (rules.value?.manual) {
      const f = familyRule.value
      if (!townRule.value.charter.trim()) {
        error.value = '请填写行规名称。'
        tab.value = 'trade'
        editingTrade.value = true
        return
      }
      if (!f.project.trim() || !f.duty.trim() || !f.other.trim() || f.duty.trim() === f.other.trim()) {
        error.value = '请写好住宅改善项目和两项不同的家务。'
        tab.value = 'paths'
        editingPaths.value = true
        return
      }
    }
    if (lifePaths?.manual && (!lifePaths.household.label.trim() || !lifePaths.livelihood.leanName.trim()
      || !lifePaths.livelihood.prosperName.trim() || lifePaths.careers.some(c => {
        const names = Object.keys(titles).map(key => c[key].trim())
        return names.includes('') || new Set(names).size < 3
      }))) {
      error.value = '请写好共同活动和生活习惯，每个行当的三个职称也要各不相同。'
      tab.value = 'paths'
      editingPaths.value = true
      return
    }
    if (worldNeeds.some(n => !n.name.trim() || (n.taboo.action && !n.taboo.name.trim()))) {
      error.value = '请先填写需求名和已启用的禁忌名。'
      tab.value = 'customs'
      return
    }
    const plan = { places: sites.map(s => ({ ...s.rule, manual: s.manual })),
      residents: people.map(p => ({ ...p.profile, manual: p.manual })), customs, groups, worldNeeds, industry, lifePaths, chapters: rules.value,
      playerMemory: memoryRule.value, invitations: view.value.invitations }
    await saveTownBehavior(props.mapId, { ...version(), plan })
    if (request === token) emit('saved', !upgrade)
  } catch (err) { if (request === token) error.value = err.message }
  finally { if (request === token) busy.value = '' }
}
watch(() => [props.open, props.mapId], () => {
  if (props.open && props.mapId) load()
  else cancel()
}, { immediate: true })
onBeforeUnmount(cancel)
</script>

<style scoped>
.life-book { color: var(--town-paper-ink); font-size: var(--fs-sm); }
.book-line, .book-entry, .book-actions { display: flex; align-items: center; gap: 12px; }
.book-line { justify-content: space-between; flex-wrap: wrap; gap: 4px 10px; margin-bottom: 12px; }
.book-line span, .book-note, .book-error, .book-copy span, .book-reason { color: var(--town-paper-muted); font-size: var(--fs-xs); line-height: 1.6; }
.book-note, .book-error { margin: 4px 0 12px; }
.book-error, .book-copy small { color: var(--town-paper-accent); }
.book-tabs { position: sticky; top: 0; z-index: 1; }
.book-store { padding-right: 1px; display: grid; justify-items: end; gap: 5px; color: var(--town-paper-muted); font-size: var(--fs-xs); }
.book-workers { display: flex; flex-wrap: wrap; gap: 2px 10px; }
.book-edit, .book-titles { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 6px; }
.book-edit { margin: 8px 0 14px; }
.book-whole { grid-column: 1 / -1; }
.book-titles { grid-template-columns: repeat(3, minmax(0, 1fr)); }
.book-edit > *, .book-titles > * { min-width: 0; }
@media (max-width: 420px) {
  .book-titles { grid-template-columns: 1fr; }
}
.book-page { margin-top: 12px; min-height: 130px; }
.book-page h3 { font-size: var(--fs-md); color: var(--town-paper-accent); margin: 12px 0 2px; }
.book-entry { padding: 10px 0; border-bottom: 1px dashed var(--town-paper-line); }
.book-entry:last-child { border: 0; }
.book-stamp { flex: none; font-size: var(--fs-xs); color: var(--town-paper-accent); font-weight: 700; border: 1.5px solid currentColor; border-radius: 4px; padding: 1px 6px; transform: rotate(-3deg); }
.book-copy { min-width: 0; flex: 1; display: flex; flex-direction: column; overflow-wrap: anywhere; }
.book-reason { max-width: 38%; text-align: right; }
.book-art, .book-face { width: 48px; height: 48px; flex: none; object-fit: contain; image-rendering: pixelated; }
.book-face { object-fit: cover; object-position: center 12%; border-radius: 50%; image-rendering: auto; }
.book-actions { width: 100%; flex-wrap: wrap; justify-content: flex-end; gap: 6px; }
.book-pair { display: flex; flex: none; }
.book-pair:empty { display: none; }
.book-pair img + img { margin-left: -12px; }
.book-supply { display: flex; justify-content: space-between; align-items: baseline; gap: 4px; margin: 12px 0; color: var(--town-paper-muted); font-size: var(--fs-xs); }
.book-supply strong { font-size: var(--fs-lg); color: var(--town-paper-ink); font-variant-numeric: tabular-nums; }
.book-person { display: grid; gap: 6px; min-width: 0; }
.book-select { width: 132px; flex: none; }
.life-page-enter-active, .life-page-leave-active { transition: opacity .3s ease, transform .3s ease; }
.life-page-enter-from, .life-page-leave-to { opacity: 0; transform: translateY(4px); }
@media (max-width: 520px) {
  .book-entry { gap: 8px; }
  .book-select { width: 114px; }
  .book-art, .book-face { width: 35px; height: 40px; }
}
</style>
