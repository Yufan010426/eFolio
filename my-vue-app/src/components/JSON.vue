<template>
  <section style="padding:16px; font-family: Arial">
    <!-- Activity 1 -->
    <h2>Activity 1: Import JSON</h2>
    <p>Loaded authors: <strong>{{ authors.length }}</strong></p>
    <p>Loaded bookstores: <strong>{{ bookstores.length }}</strong></p>

    <hr/>

    <!-- Activity 2 -->
    <h2>Activity 2: Computed Properties</h2>

    <!-- 2.1 -->
    <h3>2.1 Authors born after 1850</h3>
    <ul>
      <li v-for="a in modernAuthors" :key="a.name">
        {{ a.name }} ({{ a.birthYear }})
      </li>
    </ul>

    <!-- 2.2 -->
    <h3>2.2 All Famous Works</h3>
    <ul>
      <li v-for="work in allFamousWorks" :key="work">{{ work }}</li>
    </ul>

    <hr/>

    <!-- Activity 3 -->
    <h2>Activity 3: v-for directive</h2>

    <!-- 3.1 -->
    <h3>3.1 All Authors</h3>
    <ul>
      <li
        v-for="author in authors"
        :key="author.name"
        :title="author.name === 'George Orwell' ? 'Highlighted author' : 'Author'"
        :class="{ highlight: author.name === 'George Orwell' }"
        :style="author.name === 'George Orwell'
                  ? { backgroundColor: '#fff7cc', border: '1px solid #e6c200' }
                  : {}"
      >
        {{ author.name }} ({{ author.birthYear }})
      </li>
    </ul>

    <!-- 3.2 -->
    <h3>3.2 Authors born after 1850</h3>
    <ul>
      <li v-for="author in modernAuthors" :key="author.name">
        {{ author.name }} ({{ author.birthYear }})
      </li>
    </ul>

    <!-- 3.3 -->
    <h3>3.3 All Famous Works</h3>
    <ul>
      <li v-for="work in allFamousWorks" :key="work">{{ work }}</li>
    </ul>

    <hr/>

    <!-- Activity 4 -->
    <h2>Activity 4: v-if & v-show</h2>
    <button @click="toggleMessage">Toggle Message</button>

    <!-- v-if / v-else -->
    <p v-if="showMessage" class="success">🎉 You're a Vue superstar!</p>
    <p v-else class="message">Click the button to see a message.</p>

    <!-- v-show -->
    <p v-show="showMessage" class="hint">This line is controlled by v-show</p>
  </section>
</template>

<script>
import { ref, computed } from "vue";
import authors from "../assets/json/authors.json";
import bookstores from "../assets/json/bookstore.json";

export default {
  name: "JSONDemo",
  setup() {
    // Activity 2：computed
    const modernAuthors = computed(() =>
      authors.filter((author) => author.birthYear > 1850)
    );

    const allFamousWorks = computed(() =>
      authors.flatMap((author) => author.famousWorks.map((w) => w.title))
    );

    // Activity 4：v-if / v-show 切换
    const showMessage = ref(false);
    const toggleMessage = () => (showMessage.value = !showMessage.value);

    return {
      authors,
      bookstores,
      modernAuthors,
      allFamousWorks,
      showMessage,
      toggleMessage,
    };
  },
};
</script>

<style scoped>
.success { color: #1a7f37; font-weight: 700; }
.message { color: #666; }
.hint { color: #0b5fff; }
hr { margin: 16px 0; opacity: .2; }

/* Task 2.2: 高亮 George Orwell */
.highlight {
  font-weight: 700;
  color: #b45309;
  padding: 2px 6px;
  border-radius: 6px;
}
</style>
