<script setup>
import { ref } from 'vue'
import InputText from 'primevue/inputtext'
import Password from 'primevue/password'
import Checkbox from 'primevue/checkbox'
import Dropdown from 'primevue/dropdown'
import Textarea from 'primevue/textarea'
import Button from 'primevue/button'
import Card from 'primevue/card'
import DataTable from 'primevue/datatable'
import Column from 'primevue/column'

const formData = ref({
  username: '',
  password: '',
  isAustralian: false,
  gender: null,
  reason: ''
})

const genderOptions = [
  { label: 'Male', value: 'Male' },
  { label: 'Female', value: 'Female' },
  { label: 'Other', value: 'Other' }
]

const submittedCards = ref([])

const errors = ref({
  username: null,
  password: null,
  gender: null,
  reason: null
})

const validateName = (blur = false) => {
  if (formData.value.username.trim().length < 3) {
    if (blur) errors.value.username = 'Username must be at least 3 characters.'
  } else {
    errors.value.username = null
  }
}

const validatePassword = (blur = false) => {
  const pwd = formData.value.password
  const minLength = 8
  const hasUpper = /[A-Z]/.test(pwd)
  const hasLower = /[a-z]/.test(pwd)
  const hasNumber = /\d/.test(pwd)
  const hasSpecial = /[!@#$%^&*(),.?":{}|<>_\-\\[\]]/.test(pwd)

  if (pwd.length < minLength) {
    if (blur) errors.value.password = `Password must be at least ${minLength} characters.`
  } else if (!hasUpper) {
    if (blur) errors.value.password = 'Password must contain at least one uppercase letter.'
  } else if (!hasLower) {
    if (blur) errors.value.password = 'Password must contain at least one lowercase letter.'
  } else if (!hasNumber) {
    if (blur) errors.value.password = 'Password must contain at least one number.'
  } else if (!hasSpecial) {
    if (blur) errors.value.password = 'Password must contain at least one special character.'
  } else {
    errors.value.password = null
  }
}

const validateGender = (blur = false) => {
  if (!formData.value.gender) {
    if (blur) errors.value.gender = 'Please select your gender.'
  } else {
    errors.value.gender = null
  }
}

const validateReason = (blur = false) => {
  if (formData.value.reason.trim().length < 10) {
    if (blur) errors.value.reason = 'Reason must be at least 10 characters.'
  } else {
    errors.value.reason = null
  }
}

const validateAll = () => {
  validateName(true)
  validatePassword(true)
  validateGender(true)
  validateReason(true)
  return Object.values(errors.value).every(v => v === null)
}


const clearForm = () => {
  formData.value = {
    username: '',
    password: '',
    isAustralian: false,
    gender: null,
    reason: ''
  }
  Object.keys(errors.value).forEach(k => (errors.value[k] = null))
}

const submitForm = () => {
  const ok = validateAll()
  if (!ok) return
  submittedCards.value.push({ ...formData.value })
  clearForm()
}
</script>

<template>
  <div class="wrapper">
    <h1 class="title">User Information Form</h1>

    <div class="form">
      <div class="form-row">
        <label class="label">Username</label>
        <InputText
          v-model="formData.username"
          class="w-full"
          placeholder="Enter your username"
          @blur="validateName(true)"
          @input="validateName(false)"
        />
        <small v-if="errors.username" class="p-error block">{{ errors.username }}</small>
      </div>

      <div class="form-row">
        <label class="label">Password</label>
        <Password
          v-model="formData.password"
          :feedback="false"
          toggleMask
          class="w-full"
          inputClass="w-full"
          @blur="validatePassword(true)"
          @input="validatePassword(false)"
        />
        <small v-if="errors.password" class="p-error block">{{ errors.password }}</small>
      </div>

      <div class="form-row flex items-center gap-2">
        <Checkbox v-model="formData.isAustralian" :binary="true" inputId="aus" />
        <label for="aus" class="label-inline">Australian Resident?</label>
      </div>

      <div class="form-row">
        <label class="label">Gender</label>
        <Dropdown
          v-model="formData.gender"
          :options="genderOptions"
          optionLabel="label"
          optionValue="value"
          placeholder="Select your gender"
          class="w-full"
          @blur="validateGender(true)"
          @change="validateGender(false)"
        />
        <small v-if="errors.gender" class="p-error block">{{ errors.gender }}</small>
      </div>

      <div class="form-row">
        <label class="label">Reason for Joining</label>
        <Textarea
          v-model="formData.reason"
          rows="4"
          autoResize
          class="w-full"
          placeholder="Tell us why you are joining"
          @blur="validateReason(true)"
          @input="validateReason(false)"
        />
        <small v-if="errors.reason" class="p-error block">{{ errors.reason }}</small>
      </div>

      <div class="form-actions">
        <Button label="Submit" @click="submitForm" />
        <Button label="Clear" severity="secondary" @click="clearForm" />
      </div>
    </div>

    <div v-if="submittedCards.length" class="cards">
      <Card
        v-for="(card, idx) in submittedCards"
        :key="idx"
        class="card"
      >
        <template #title>User Information</template>
        <ul class="list">
          <li><strong>Username:</strong> {{ card.username }}</li>
          <li><strong>Password:</strong> {{ card.password }}</li>
          <li><strong>Australian Resident:</strong> {{ card.isAustralian ? 'Yes' : 'No' }}</li>
          <li><strong>Gender:</strong> {{ card.gender }}</li>
          <li><strong>Reason:</strong> {{ card.reason }}</li>
        </ul>
      </Card>
    </div>

    <div v-if="submittedCards.length" class="table">
      <h2 class="subtitle">Submitted Users (PrimeVue DataTable)</h2>
      <DataTable :value="submittedCards" dataKey="username" stripedRows>
        <Column field="username" header="Username" />
        <Column field="isAustralian" header="AU Resident">
          <template #body="{ data }">
            {{ data.isAustralian ? 'Yes' : 'No' }}
          </template>
        </Column>
        <Column field="gender" header="Gender" />
        <Column field="reason" header="Reason" />
      </DataTable>
    </div>
  </div>
</template>

<style scoped>
.wrapper {
  max-width: 880px;
  margin: 0 auto;
  padding: 16px;
}

.title {
  text-align: center;
  margin: 20px 0 28px;
  text-shadow: 0 2px 4px rgba(0,0,0,.08);
}

.subtitle {
  margin: 12px 0;
}

.form {
  padding: 18px;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0,0,0,.04);
  margin-bottom: 18px;
}

.form-row { margin-bottom: 14px; }
.label { display: block; margin-bottom: 6px; font-weight: 600; }
.label-inline { font-weight: 500; }

.form-actions { display: flex; gap: 8px; margin-top: 8px; }

.cards {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 12px;
  margin: 12px 0 20px;
}

.card :deep(.p-card-title) { font-size: 1.05rem; }
.list { list-style: none; padding-left: 0; margin: 0; }
.list li { padding: 4px 0; }

.w-full { width: 100%; }
.flex { display: flex; }
.items-center { align-items: center; }
.gap-2 { gap: 8px; }
.block { display: block; }
</style>
