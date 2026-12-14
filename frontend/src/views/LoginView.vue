<template>
  <div class="container py-5" style="max-width: 450px;">
    <div class="card shadow-sm border-0">
      <div class="card-body p-4">
        <h4 class="fw-bold text-center mb-4">{{ isRegister ? 'สมัครสมาชิก (Customer)' : 'เข้าสู่ระบบ JobHub' }}</h4>
        <form @submit.prevent="handleSubmit">
          <div v-if="isRegister" class="mb-3">
            <label class="form-label">ชื่อ-นามสกุล</label>
            <input v-model="form.full_name" type="text" class="form-control" required>
          </div>
          <div v-if="isRegister" class="mb-3">
            <label class="form-label">อีเมล</label>
            <input v-model="form.email" type="email" class="form-control" required>
          </div>
          <div class="mb-3">
            <label class="form-label">ชื่อผู้ใช้งาน (Username)</label>
            <input v-model="form.username" type="text" class="form-control" required>
          </div>
          <div class="mb-3">
            <label class="form-label">รหัสผ่าน (Password)</label>
            <input v-model="form.password" type="password" class="form-control" required>
          </div>
          <button type="submit" class="btn btn-primary w-100">{{ isRegister ? 'สมัครสมาชิก' : 'เข้าสู่ระบบ' }}</button>
        </form>
        <div class="text-center mt-3">
          <a href="#" @click.prevent="isRegister = !isRegister" class="small">
            {{ isRegister ? 'มีบัญชีแล้ว? เข้าสู่ระบบ' : 'ยังไม่มีบัญชี? สมัครสมาชิกใหม่' }}
          </a>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useAuthStore } from '../stores/auth';
import { useRouter } from 'vue-router';

const authStore = useAuthStore();
const router = useRouter();
const isRegister = ref(false);
const form = ref({ username: '', email: '', password: '', full_name: '' });

const handleSubmit = async () => {
  try {
    if (isRegister.value) {
      await authStore.register(form.value);
      alert('สมัครสมาชิกสำเร็จ กรุณาเข้าสู่ระบบ');
      isRegister.value = false;
    } else {
      await authStore.login(form.value.username, form.value.password);
      const userRole = authStore.user?.role;
      if (['SuperAdmin', 'Admin', 'staff'].includes(userRole)) {
        router.push('/dashboard');
      } else {
        router.push('/');
      }
    }
  } catch (err) {
    alert(err.response?.data?.message || 'ข้อมูลไม่ถูกต้อง');
  }
};
</script>
