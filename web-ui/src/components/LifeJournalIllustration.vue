<template>
  <!-- 装饰性纸艺插图只读公开的活动文字，不猜测人物外观和事件结果。 -->
  <svg class="illustration" :class="kind" :viewBox="mini ? '64 0 312 312' : '0 0 440 300'"
    preserveAspectRatio="xMidYMid slice" aria-hidden="true" fill="none" stroke="var(--pen)"
    stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
    <defs>
      <linearGradient :id="uid + 'wash'" x1="0" y1="0" x2=".35" y2="1">
        <stop stop-color="var(--sky)" />
        <stop offset="1" stop-color="var(--haze)" />
      </linearGradient>
      <pattern :id="uid + 'dots'" width="6" height="6" patternUnits="userSpaceOnUse" stroke="none">
        <circle cx="2" cy="2" r=".85" fill="var(--pen)" opacity=".13"/>
        <circle cx="5" cy="5" r="1" fill="var(--cream)" opacity=".42"/>
      </pattern>
      <g :id="uid + 'sprig'" stroke-width="2">
        <path d="M0 0Q17-53 8-114M10-16Q5-38-10-50M11-49Q14-73 33-85"/>
        <path fill="var(--leaf)" d="M9-102Q-12-119 1-145Q19-128 9-102ZM11-70Q-19-76-24-107Q8-103 11-70ZM10-31Q29-61 54-55Q45-27 10-31Z"/>
        <path fill="var(--mint)" d="M20-70Q21-104 49-111Q49-80 20-70ZM0-41Q-33-66-38-39Q-34-20 0-41Z"/>
        <path d="m9-109-5-20m2 52-16-16m35 15 13-20M-5-41l-19-2m43 7 19-12" stroke-width="1.4"/>
      </g>
      <g :id="uid + 'bloom'" stroke-width="2.1">
        <ellipse v-for="i in 8" :key="i" cx="0" cy="-14" rx="7" ry="13" :transform="'rotate(' + 45*i + ')'" fill="var(--cream)" />
        <circle r="10" fill="var(--honey)"/><path d="m-4 0 1-3m5 6 2-4" stroke-width="1.5"/>
      </g>
      <path :id="uid + 'star'" d="M0-13Q1-1 9 0Q1 1 0 13Q-1 1-9 0Q-1-1 0-13Z" fill="var(--honey)" stroke-width="1.6"/>
    </defs>
    <path d="M0 0H440V300H0Z" :fill="'url(#' + uid + 'wash)'" stroke="none"/>
    <g v-if="night">
      <circle cx="300" cy="76" r="58" fill="var(--rose)" opacity=".18" stroke="none"/>
      <path d="M312 36a39 39 0 1 0 27 64 42 42 0 0 1-27-64Z" fill="var(--cream)" stroke="var(--gold)"/>
      <g stroke="var(--cream)" fill="var(--gold)">
        <path v-for="p in ['46 102','233 40','373 82','202 115','125 35','68 55','382 148']" :key="p"
          :transform="'translate('+p+')'" d="M0-6V6M-4 0H4" stroke-width="1.8"/>
        <circle v-for="i in 33" :key="i" :cx="i*173%439" :cy="15+i*41%145" r="1" stroke-width=".5"/>
      </g>
      <g v-if="kind === 'festival'" transform="translate(119 116)" stroke-width="3.4">
        <g v-for="i in 19" :key="i" :transform="'rotate('+ 360*i/19 +')'" :stroke="i%2 ? 'var(--gold)' : 'var(--rose)'">
          <path d="M0-15Q0-34-3-44M-5-54l-1-4m-4-10-1-2"/>
          <path v-if="i%3" d="M8-36Q15-62 7-83" stroke-dasharray="3 6" stroke-width="2"/>
        </g>
        <circle r="6" fill="var(--gold)" stroke="none"/>
      </g>
      <path v-else d="M0 156q14-16 46-10 22-41 58-17 34-9 49 13l60 8q-81 9-213 6M264 142l54-6q34-33 60-10 19-39 62-25v43" stroke="none" fill="var(--lilac)" opacity=".5"/>
      <path fill="var(--far)" stroke="none" d="M0 190q55-48 117-19t125-1q86 17 198-18v148H0Z"/>
      <g v-for="(h, i) in [76,52,85,57,45,69,57,45,78,46,86,53,82,62,98]" :key="i" :transform="'translate('+(31*i-9)+' '+(251-h)+')'">
        <path :d="'M0 0H32V'+h+'H0Z'" fill="var(--far)" stroke-width="1.8"/>
        <path d="M5 5v34m7-34v34m7-34v34m7-34v34" stroke-width="3" :stroke="i%3 ? 'var(--gold)' : 'var(--mint)'" stroke-dasharray="4 7"/>
      </g>
      <path d="M0 241v-41l27-16 33 18v-29l20-12 18 12v43l57-20 32 12v29l48-25 49 12 60-38 31 16 41-27 24 15v110H0Z" fill="var(--pen)"/>
      <path d="M16 208h29m-29 12h13m40-35h19m-19 13h19m23 29h51m46 10h59m47-14h42m38-14h28" stroke="var(--honey)" stroke-width="6" stroke-dasharray="5 9"/>
      <g transform="translate(211 58)">
        <path d="m-16 177 2-98h28l3 98" fill="var(--far)"/><path d="M-23 88Q-6 57 0 4q4 50 23 84Z" fill="var(--pen)"/>
        <path d="M-19 92h38v43h-38z" fill="var(--lilac)"/><circle cy="111" r="14" fill="var(--cream)"/>
        <path d="M0 101v10l7 3M-24 136h47M-9 150v19M0 150v19m9-19v19" stroke-width="3.5"/>
      </g>
      <path d="M0 259Q168 236 440 249V300H0" fill="var(--far)"/>
      <path d="M83 262h77m-116 9h41m118 8h66m-49 7h38m-2-20h39m14 8h67" stroke-width="3.5" stroke="var(--rose)"/>
      <path d="M-5 6Q208 93 448 19" />
      <g v-for="(p,i) in ['21 16','65 30','108 40','151 47','191 51','233 53','270 52','350 43','394 33','430 24']" :key="i"
        :transform="'translate('+p+')'">
        <path d="M0 0v9"/><circle cy="13" r="11" opacity=".18" stroke="none" fill="var(--gold)"/>
        <path d="M-3 8h6q8 11-3 12-10-1-3-12Z" :fill="i%3 ? 'var(--gold)' : 'var(--rose)'" stroke-width="1.6"/>
      </g>
    </g>
    <g v-else>
      <path d="M-5 216Q97 173 207 198T455 189V317H-5Z" fill="var(--cream)" opacity=".66" stroke="none"/>
      <path d="M-4 254q244-33 454 0m-460 23q215-39 466-1M26 304l89-93m10 92 42-92m52 89v-85m94 86-39-94m151 97-90-99" stroke="var(--rose)" opacity=".42" stroke-width="9"/>
      <ellipse cx="216" cy="249" rx="147" ry="16" fill="var(--pen)" stroke="none" opacity=".17"/>
      <circle cx="220" cy="151" r="132" stroke="var(--cream)" opacity=".6" stroke-dasharray="1 6"/>
      <path d="M-6 45Q112 11 149-4M333-4Q372 35 446 34" stroke-width="1.8"/>
      <path d="M12 39l24 17 6-25M59 26l22 13 5-21M104 12l20 12 8-22M360 17l7 23 19-15M403 31l13 25 17-22"
        fill="var(--rose)" stroke-width="1.6"/>
      <use v-for="pos in ['65 130','345 92','90 71','271 29','383 175','172 52','51 211']" :key="pos" :href="'#'+uid+'star'" :transform="'translate('+pos+')'"/>
      <use :href="'#'+uid+'sprig'" transform="translate(132 234) rotate(-42) scale(.83)"/>
      <use :href="'#'+uid+'sprig'" transform="translate(304 225) rotate(42) scale(-.86 .86)"/>
      <g v-if="kind === 'rain'">
        <path v-for="i in 24" :key="i" :transform="'translate('+(18+i*83%418)+' '+(15+i*47%178)+')'" d="M4 0 0 10" stroke="var(--cream)" stroke-width="3.4"/>
        <path d="M101 86Q108 44 144 51Q165 12 211 31Q252 4 280 43Q326 35 334 86Z" fill="var(--cream)"/>
        <path d="M127 70q6-12 21-9m97-22q15-3 20 9" stroke="var(--tan)" stroke-width="4"/>
        <path v-for="p in ['145 101','220 95','278 110']" :key="p" :transform="'translate('+p+')'" d="M0 0Q-18 27 0 27T0 0Z" fill="var(--sky)"/>
        <g transform="rotate(5 220 196)">
          <path d="M150 151H290L280 237C277 259 164 259 161 237Z" fill="var(--lilac)"/>
          <path d="M153 174Q220 198 287 174L282 222Q220 245 159 222Z" fill="var(--honey)"/>
          <ellipse cx="220" cy="151" rx="72" ry="16" fill="var(--cream)"/>
          <ellipse cx="220" cy="151" rx="63" ry="10" fill="var(--far)" stroke-width="1.7"/>
          <path d="M163 235q58 20 115 0M207 216v-19l28-5v19m-28-9 28-5" stroke-width="3.4"/>
          <ellipse cx="202" cy="216" rx="6" ry="4" fill="var(--pen)"/><ellipse cx="230" cy="211" rx="6" ry="4" fill="var(--pen)"/>
        </g>
        <path d="M207 149q-10-19-23-20m34 18-2-12m14 13q7-15 18-18" stroke="var(--cream)" stroke-width="4"/>
        <path d="M106 136l-12-6m11 19-18 3m238-39 12-12m-5 24 17-2" stroke-width="3"/>
      </g>
      <g v-else-if="kind === 'keepsake' || kind === 'nap'">
        <path d="m110 151 15-60 209 5-4 62" fill="var(--tan)"/>
        <path d="m102 159-39-32 59-29 18 57m176-9 23-41 43 34-48 33" fill="var(--gold)"/>
        <g v-if="kind === 'nap'">
          <path d="M164 168c-12-66 70-80 113-66 40 13 54 23 54 61Z" fill="var(--honey)"/>
          <path d="M243 102q8 7 5 20m24-15q6 8 2 19m20-10q7 8 4 16" stroke="var(--terra)" stroke-width="7"/>
          <path d="M123 131q-8-22 2-62l34 24q16-9 45-2l32-23q11 22 2 59c19 65-135 64-115 4Z" fill="var(--honey)"/>
          <path d="m130 96 2-13 13 14m72 1 13-15 1 19" fill="var(--rose)" stroke-width="1.8"/>
          <path d="M132 146q17-19 35-12 14-24 29-1 25-8 35 16-37 42-99-3" fill="var(--cream)" stroke="none"/>
          <path d="M148 130q7 8 14 0m38-1q7 9 14-1m-42 14q6 6 10-1 6 7 11 0m-14-4h6l-3 3ZM125 139l-17-3m18 11-16 4m125-13 17-5m-17 12 18 4"/>
          <path d="m170 95 2 10m11-12v15m12-12-2 9" stroke="var(--terra)" stroke-width="5"/>
          <path d="m258 77 13-2-10 14 14-2m9-33 18-3-13 21 17-4M314 30l21-5-14 25 24-5" stroke-width="3.6"/>
        </g>
        <g v-else>
          <g transform="rotate(-14 171 118)">
            <rect x="114" y="78" width="124" height="89" rx="3" fill="var(--cream)"/>
            <path d="m116 81 58 52 62-51m-120 83 41-44M232 163l-43-40" stroke-width="1.9"/>
            <path d="M177 136c-46-26-6-40 0-20 13-23 42-2 0 20Z" fill="var(--coral)"/>
          </g>
          <g transform="rotate(13 272 100)">
            <rect x="236" y="52" width="72" height="101" fill="var(--cream)" rx="2"/>
            <path d="M244 60h56v64h-56z" fill="var(--mint)" stroke-width="1.5"/>
            <circle cx="282" cy="77" r="10" fill="var(--gold)" stroke="none"/>
            <path d="m244 114 14-30 14 17 14-11 14 24v10h-56Z" fill="var(--leaf)" stroke-width="1.4"/>
          </g>
          <use :href="'#'+uid+'bloom'" transform="translate(317 114) rotate(11) scale(.85)"/>
          <path d="M120 151q-1-19 17-19h85q21 0 22 24" fill="var(--rose)"/>
          <path d="M190 158q2-41 37-35t58 6q45-8 43 29" fill="var(--lilac)"/>
          <path d="M206 136q7 10 16 0t16 0 16 0 16 0 16 0 16 0" stroke="var(--cream)" stroke-width="4"/>
        </g>
        <path d="M107 155h226l-15 92q-71 11-197-1Z" fill="var(--tan)"/>
        <path d="m108 156 223-1 20 33-112 3-15-28-12 26-121 1Z" fill="var(--gold)"/>
        <path d="M123 198h195m-185 18 10-11m-8 20 15-18m143 31 12-11m-3 12 5-5" stroke-width="1.5"/>
        <rect x="181" y="205" width="75" height="31" rx="3" fill="var(--cream)" stroke-width="2"/>
        <path d="M195 216h47m-42 9h26" stroke-dasharray="6 3 9 2" stroke-width="2"/>
        <g v-if="kind === 'nap'">
          <path d="M143 157q-14 19 4 23t16-22m33-1q-13 21 5 23 18 2 11-23" fill="var(--cream)"/>
          <path d="M276 140q71 1 57 74t34 18c16-21 27 8 7 25-28 25-75 10-69-35 7-50-14-40-45-50" fill="var(--honey)"/>
          <path d="m315 168 10-4m-9 22 14 1m-19 54 14-3m8 22 4-10" stroke="var(--terra)" stroke-width="6"/>
        </g>
        <path v-else d="M165 148q-63-5-43-27t46 23q22-40 37-23t-30 29l20 52-17-8-4 10-6-51-21 61-3-16-15 3Z" fill="var(--coral)" />
      </g>
      <g v-else-if="kind === 'practice'">
        <path d="M90 181c-57-100 106 77 183 11 32-27 53-16 83-11l-17 13 11 25c-38-21-93 42-154 17S90 173 90 181Z" fill="var(--rose)"/>
        <path d="M151 203q77 48 144 2" stroke="var(--cream)" stroke-width="4"/>
        <g transform="translate(151 195) rotate(54) scale(.93)">
          <path d="M0-233l17 43-3 182h-28l-4-182Z" fill="var(--cream)"/>
          <path d="M0-231v214l13 7 4-180Z" fill="var(--mint)" stroke-width="1.6"/>
          <path d="m-8-155 1 85M9-178 7-96" stroke="var(--far)" stroke-width="1.5"/>
          <rect x="-10" y="5" width="20" height="70" rx="4" fill="var(--coral)"/>
          <path d="m-9 20 17 11-16 12 16 13-15 11M10 20-9 31 9 44-9 56 9 69" stroke="var(--gold)" stroke-width="3.2"/>
          <path d="M-53-34q24 25 42 10L0-49l12 25q19 12 41-10 2 37-40 41L0 22-12 7q-43-6-41-41Z" fill="var(--honey)"/>
          <path d="M0-28 12-10 0 6-12-10Z" fill="var(--leaf)"/>
          <path d="M-12 68h24l6 11L0 94l-18-15Z" fill="var(--honey)"/>
          <path d="M0 74 7 80 0 86-7 80Z" fill="var(--coral)"/>
        </g>
        <use :href="'#'+uid+'star'" transform="translate(268 121) scale(1.5)"/>
        <path d="M98 95q39 2 39-24-24 0-39 24Zm186 66q8 20 33 12-22-20-33-12ZM171 107q-22-1-19-23 21 2 19 23Z" fill="var(--rose)"/>
      </g>
      <g v-else>
        <g v-if="kind === 'garden'">
          <use :href="'#'+uid+'sprig'" transform="translate(195 201) rotate(-21) scale(1.15)"/>
          <use :href="'#'+uid+'sprig'" transform="translate(229 230) rotate(17) scale(-1.1 1.1)"/>
          <path d="M222 180q13-55-18-112m7 92q-5-54-58-63m85 63 53-65" />
          <use v-for="p in ['205 64','153 95','290 100','234 120']" :key="p" :href="'#'+uid+'bloom'" :transform="'translate('+p+') scale(1.2)'"/>
          <path d="m146 159 21 91h102l21-91Z" fill="var(--terra)"/>
          <rect x="135" y="155" width="165" height="26" rx="6" fill="var(--tan)"/>
          <path d="M170 204q13 23 25 0t25 0 25 0 25 0m-90 28h75" stroke="var(--cream)" stroke-width="4"/>
        </g>
        <g v-else-if="kind === 'dessert'">
          <ellipse cx="220" cy="240" rx="132" ry="20" fill="var(--mint)"/>
          <path d="M122 143h193l-25 96q-64 13-144 0Z" fill="var(--rose)"/>
          <path d="m145 155 15 78m12-77 10 80m16-80 6 81m17-81v81m23-81-4 81m27-80-8 78m31-80-11 78" stroke="var(--cream)" stroke-width="7"/>
          <path d="M117 151q-17-28 39-46-7-21 35-30 37-4 24-38 44 8 43 43 44 8 44 39 48 32 6 45-28 10-43-2-39 21-61 0-34 12-50-3-24 10-37-8Z" fill="var(--cream)"/>
          <path d="M157 107q74 24 98-26m44 40q-5 23-76 22" stroke-width="2.2"/>
          <path d="M205 73q-15 30-37-2-17-27 18-22 26-17 19 24Z" fill="var(--coral)"/>
          <path d="M184 54q-25-13-8-26l10 13 16-13q7 17-18 26Z" fill="var(--leaf)"/>
          <path d="m146 134 5-5m19 11 6 3m92-40 7 4m-59-16 4-8m-14 51-1 4" stroke="var(--coral)" stroke-width="5"/>
        </g>
        <g v-else>
          <g transform="rotate(-10 190 160)">
            <rect x="116" y="59" width="145" height="176" rx="7" fill="var(--leaf)"/>
            <rect x="112" y="53" width="143" height="176" rx="6" fill="var(--cream)"/>
            <path d="M121 79h122m-122 18h122m-122 18h122m-122 18h122m-122 18h122m-122 18h122m-122 18h122m-122 18h122" stroke="var(--mint)" stroke-width="1.6"/>
            <path d="M140 54v172" stroke="var(--rose)" stroke-width="1.6"/>
            <path v-for="i in 7" :key="i" :d="'M121 '+(55+i*21)+'q-25 5-11-8'" stroke-width="3.6"/>
            <g v-if="kind === 'music'">
              <path d="M163 126V91l55-11v33m-53-13 53-10" stroke-width="4"/>
              <ellipse cx="154" cy="128" rx="9" ry="6" fill="var(--pen)"/><ellipse cx="210" cy="117" rx="9" ry="6" fill="var(--pen)"/>
            </g>
            <g v-else-if="kind === 'letter'">
              <path d="M185 122c-71-33-13-71 0-38 18-39 67-4 0 38Z" fill="var(--rose)"/>
            </g>
            <g v-else>
              <path d="M152 77q4-11 7 0t8-1q6-19 8 1l9-3 8 2 9-4M151 93q7-10 11-1t10-2l8 5 6-3 9 2m-41 16q6-11 8-3t15-1l8 6m-34 17h36" stroke-width="2.2"/>
              <use :href="'#'+uid+'bloom'" transform="translate(220 95) scale(.66)"/>
            </g>
          </g>
          <path d="M106 228l82-71 10 11-80 71-27 8Z" fill="var(--honey)"/>
          <path d="m106 229 10 10-24 7Zm59-53 10 11" fill="var(--cream)"/>
          <path d="M100 238l3 5-11 3Z" fill="var(--pen)"/>
          <ellipse cx="264" cy="237" rx="103" ry="21" fill="var(--cream)"/>
          <ellipse cx="265" cy="237" rx="74" ry="11" fill="var(--rose)" stroke-width="1.5"/>
          <path d="M326 154q45-25 44 12t-57 44l5-17q38-7 36-24 0-15-26 0Z" fill="var(--cream)"/>
          <path d="M194 148q-3 52 37 86 20 9 65 0 39-31 37-86Z" fill="var(--lilac)"/>
          <path d="M202 188q58 16 122 0l-10 22q-55 14-102 0Z" stroke="none" fill="var(--cream)"/>
          <ellipse cx="263" cy="148" rx="70" ry="18" fill="var(--cream)"/>
          <ellipse cx="263" cy="150" rx="61" ry="11" fill="var(--terra)" stroke-width="1.8"/>
          <path d="M248 151q16-13 30 0m-50-1q2-6 14-5" stroke="var(--gold)"/>
          <use :href="'#'+uid+'bloom'" transform="translate(261 201) scale(.76)"/>
          <path d="M278 118c24-18-12-26 12-51m7 53c17-15-5-20 10-31" stroke="var(--cream)" stroke-width="6"/>
        </g>
      </g>
      <use :href="'#'+uid+'bloom'" transform="translate(105 238) rotate(15) scale(.87)"/>
      <use :href="'#'+uid+'bloom'" transform="translate(79 248) rotate(-11) scale(.55)"/>
      <use :href="'#'+uid+'bloom'" transform="translate(351 239) rotate(12) scale(.78)"/>
    </g>
    <path d="M0 0H440V300H0Z" :fill="'url(#' + uid + 'dots)'" stroke="none" opacity=".48"/>
  </svg>
</template>

<script setup>
import { computed, useId } from 'vue'
const props = defineProps({ item: Object, mini: Boolean, feed: Boolean })
const uid = 'sketch-' + useId()
const pictures = [
  ['nap', /打盹|午睡|小憩|睡觉|猫咪|小猫/],
  ['festival', /火药|烟花|烟火|焰火|花火/],
  ['night', /夜景|灯火|天台|星空|观星|赏月|夜游/],
  ['practice', /剑|刀法|试炼|武术|训练场|格斗/],
  ['keepsake', /整理|收拾|衣物|衣服|收纳|缝|编织|物品|礼物|修补|手工/],
  ['garden', /种植|浇水|园艺|花园|花束|花店|采花|植物|盆栽/],
  ['dessert', /烤|烘焙|甜品|甜点|蛋糕|点心|饼干|面包|食谱|料理|厨房|烹饪/],
  ['music', /歌|乐曲|音乐|琴|乐谱|乐队|吉他|演奏/],
  ['letter', /联谊|约会|午茶|聚会|咖啡|会面|信件|写信|邀请/],
  ['notes', /读|书|笔记|写|画|练习|课|研究|作业|复习|学习/],
]
const classify = text => pictures.find(([, pattern]) => pattern.test(text))?.[0]
const kind = computed(() => {
  const { title, description, location } = props.item
  if (props.feed && /雨停|雨声|下雨|雨滴|听雨/.test(title)) return 'rain'
  return classify(title) || (props.feed && classify(location)) || classify(description) || 'notes'
})
const night = computed(() => ['night', 'festival'].includes(kind.value))
</script>

<style scoped>
.illustration {
  --pen: var(--town-paper-ink);
  --cream: color-mix(in srgb, var(--button-paper-bg) 92%, var(--fun-gold));
  --gold: color-mix(in srgb, var(--fun-gold) 48%, var(--cream));
  --honey: color-mix(in srgb, var(--fun-orange) 52%, var(--gold));
  --terra: var(--town-paper-accent);
  --tan: color-mix(in srgb, var(--gold) 65%, var(--terra));
  --coral: color-mix(in srgb, var(--fun-orange) 66%,var(--fun-pink));
  --rose: color-mix(in srgb, var(--coral) 55%, var(--cream));
  --mint: color-mix(in srgb, var(--fun-teal) 32%, var(--cream));
  --leaf: color-mix(in srgb, var(--fun-teal) 40%, var(--town-paper-muted));
  --lilac: color-mix(in srgb, var(--fun-purple) 30%, var(--cream));
  --far: color-mix(in srgb, var(--sky-track) 60%, var(--fun-neutral));
  --sky: var(--mint);
  --haze: var(--cream);
  display: block;
  width: 100%;
  height: 100%;
}
.illustration:is(.letter, .nap, .dessert) { --sky: color-mix(in srgb,var(--rose) 68%,var(--cream)); --haze: var(--gold); }
.illustration:is(.practice, .music) { --sky: var(--lilac); --haze: var(--cream); }
.illustration.rain { --sky: color-mix(in srgb, var(--fun-blue) 42%, var(--cream)); --haze: var(--mint); }
.illustration:is(.night, .festival) {
  --pen: color-mix(in srgb,var(--sky-track) 57%, black);
  --sky: var(--sky-track);
  --haze: var(--rose);
}
</style>
