<script setup lang="ts">
// A small retrieval-practice quiz, inspired by mdbook-quiz from the Brown
// experimental Rust Book. One multiple-choice question per instance; drop
// several in a row at the end of a chapter.
//
// Usage in markdown:
//   <Quiz
//     question="Where do an array's chunks live?"
//     :choices="['In the array metadata', 'As separate keys in the store', 'In a single file']"
//     :answer="1"
//     explanation="Each chunk is encoded independently and written under its own key." />
import { ref, computed } from 'vue'

const props = defineProps<{
  question: string
  choices: string[]
  answer: number
  explanation?: string
}>()

const selected = ref<number | null>(null)
const revealed = ref(false)

const isCorrect = computed(() => selected.value === props.answer)

function choose(i: number) {
  if (revealed.value) return
  selected.value = i
}

function check() {
  if (selected.value === null) return
  revealed.value = true
}

function reset() {
  selected.value = null
  revealed.value = false
}
</script>

<template>
  <div class="zb-widget zb-quiz">
    <div class="zb-widget__label">Check your understanding</div>
    <p class="zb-quiz__q">{{ question }}</p>

    <ul class="zb-quiz__choices">
      <li
        v-for="(choice, i) in choices"
        :key="i"
        :class="{
          selected: selected === i,
          correct: revealed && i === answer,
          incorrect: revealed && selected === i && i !== answer,
        }"
        @click="choose(i)"
      >
        <span class="zb-quiz__marker">{{ String.fromCharCode(65 + i) }}</span>
        <span>{{ choice }}</span>
      </li>
    </ul>

    <div class="zb-quiz__actions">
      <button v-if="!revealed" :disabled="selected === null" @click="check">
        Check answer
      </button>
      <button v-else class="secondary" @click="reset">Try again</button>
    </div>

    <p v-if="revealed" class="zb-quiz__result" :class="isCorrect ? 'ok' : 'no'">
      {{ isCorrect ? 'Correct.' : 'Not quite.' }}
      <span v-if="explanation"> {{ explanation }}</span>
    </p>
  </div>
</template>

<style scoped>
.zb-quiz__q {
  font-weight: 600;
  margin: 0 0 1rem;
}
.zb-quiz__choices {
  list-style: none;
  padding: 0;
  margin: 0 0 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}
.zb-quiz__choices li {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.6rem 0.85rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  cursor: pointer;
  transition: border-color 0.15s, background 0.15s;
}
.zb-quiz__choices li:hover {
  border-color: var(--vp-c-brand-1);
}
.zb-quiz__choices li.selected {
  border-color: var(--vp-c-brand-1);
  background: var(--vp-c-bg);
}
.zb-quiz__choices li.correct {
  border-color: var(--vp-c-green-1, #2f9e44);
  background: color-mix(in srgb, var(--vp-c-green-1, #2f9e44) 10%, transparent);
}
.zb-quiz__choices li.incorrect {
  border-color: var(--vp-c-red-1, #e03131);
  background: color-mix(in srgb, var(--vp-c-red-1, #e03131) 10%, transparent);
}
.zb-quiz__marker {
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  color: var(--vp-c-text-2);
}
.zb-quiz__actions button {
  font-size: 0.85rem;
  font-weight: 600;
  padding: 0.4rem 0.9rem;
  border-radius: 8px;
  background: var(--vp-c-brand-1);
  color: #fff;
  cursor: pointer;
}
.zb-quiz__actions button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
.zb-quiz__actions button.secondary {
  background: transparent;
  color: var(--vp-c-brand-1);
  border: 1px solid var(--vp-c-brand-1);
}
.zb-quiz__result {
  margin: 1rem 0 0;
  font-size: 0.9rem;
}
.zb-quiz__result.ok {
  color: var(--vp-c-green-1, #2f9e44);
}
.zb-quiz__result.no {
  color: var(--vp-c-red-1, #e03131);
}
</style>
