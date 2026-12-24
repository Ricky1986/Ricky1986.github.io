<script setup>
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
</script>

<template>
  <div class="terminal" :aria-label="t('terminal.aria')">
    <div class="tbar" aria-hidden="true">
      <i></i><i></i><i></i>
      <span>{{ t('terminal.title') }}</span>
    </div>
    <pre><span class="p">$</span> whoami
{{ t('terminal.whoami') }}
{{ t('terminal.role') }}

<span class="p">$</span> cat <span class="k">focus.txt</span>
{{ t('terminal.focus') }}

<span class="p">$</span> ls <span class="k">stack/</span>
go  php  mysql  vue  react  typescript
vite  node  ethers  canvas  websocket  echarts

<span class="p">$</span> git log <span class="s">--oneline -3</span>
<span class="c">●</span> {{ t('terminal.commits.0') }}
<span class="c">●</span> {{ t('terminal.commits.1') }}
<span class="c">●</span> {{ t('terminal.commits.2') }}

<span class="p">$</span> <span class="cursor" aria-hidden="true"></span></pre>
  </div>
</template>

<style scoped>
.terminal {
  position: relative;
  border: 1px solid var(--line-strong);
  border-radius: 14px;
  background: #080808;
  box-shadow: 0 30px 90px rgba(0, 0, 0, .55), inset 0 1px 0 rgba(255, 255, 255, .045);
  overflow: hidden;
}

.tbar {
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 12px 15px;
  border-bottom: 1px solid var(--line);
  background: rgba(255, 255, 255, .015);
}

.tbar i {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #2c3949;
}

.tbar i:nth-child(1) {
  background: #ff5f57;
  opacity: .75;
}

.tbar i:nth-child(2) {
  background: #febc2e;
  opacity: .75;
}

.tbar i:nth-child(3) {
  background: #28c840;
  opacity: .75;
}

.tbar span {
  margin-left: auto;
  font-family: var(--mono);
  font-size: 12px;
  color: var(--dim);
  letter-spacing: .06em;
}

pre {
  padding: 20px 22px 22px;
  font-family: var(--mono);
  font-size: 12.5px;
  line-height: 1.95;
  color: #a9b8ca;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}

.p {
  color: var(--accent);
  user-select: none;
}

.c {
  color: #6b7c93;
}

.k {
  color: var(--blue);
}

.s {
  color: #e6c07b;
}

.hl {
  color: var(--text);
}

.cursor {
  display: inline-block;
  width: 7px;
  height: 13px;
  margin-left: 2px;
  vertical-align: -2px;
  background: var(--accent);
  animation: blink 1.1s steps(1) infinite;
}

@keyframes blink {
  50% {
    opacity: 0;
  }
}

@media (max-width: 980px) {
  .terminal {
    max-width: 640px;
  }
}

@media (max-width: 420px) {
  pre {
    padding: 16px;
    font-size: 12px;
  }
}
</style>
