<template>
  <div class="profile-page">
    <div class="profile-card">
      <div class="profile-header">
        <div class="avatar" :style="avatarStyle">
          <span v-if="!avatarUrl">{{ initials }}</span>
        </div>
        <div class="profile-info">
          <h1>{{ user?.username || 'Unknown user' }}</h1>
          <p class="email">{{ user?.email || 'No email set' }}</p>
          <p class="status">{{ description || 'Add a personal description to make your profile shine.' }}</p>
        </div>
      </div>

      <div class="fields">
        <label>
          Profile photo URL
          <div class="avatar-input-row">
            <input v-model="avatarUrl" placeholder="https://..." />
            <button type="button" class="upload-btn" @click="openAvatarUpload">Upload photo</button>
          </div>
          <input ref="avatarInput" type="file" accept="image/*" @change="handleAvatarUpload" hidden />
        </label>
        <label>
          Description
          <textarea v-model="description" rows="4" placeholder="Tell the world what you build..."></textarea>
        </label>
        <label>
          Achievements (comma separated)
          <input v-model="achievementsText" placeholder="Matrix runner, Code warrior" />
        </label>
      </div>

      <div class="buttons">
        <button @click="saveProfile">Save Profile</button>
        <button class="secondary" @click="logout">Logout</button>
      </div>
    </div>

    <div class="achievements-panel">
      <h2>Achievements</h2>
      <div class="chips" v-if="achievements.length">
        <span class="chip" v-for="(item, index) in achievements" :key="index">{{ item }}</span>
      </div>
      <div v-else class="empty">No achievements yet. Add one above.</div>
    </div>
  </div>
</template>

<script setup>
import { computed, ref, watch } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../store/authStore';

const router = useRouter();
const auth = useAuthStore();
const user = computed(() => auth.user);
const description = ref(user.value?.description || '');
const avatarUrl = ref(user.value?.avatarUrl || '');
const achievementsText = ref((user.value?.achievements || []).join(', '));

watch(user, () => {
  description.value = user.value?.description || '';
  avatarUrl.value = user.value?.avatarUrl || '';
  achievementsText.value = (user.value?.achievements || []).join(', ');
});

const initials = computed(() => {
  if (!user.value?.username) return 'U';
  return user.value.username.split(' ').map(part => part[0].toUpperCase()).slice(0, 2).join('');
});
const avatarStyle = computed(() => ({
  backgroundImage: avatarUrl.value ? `url(${avatarUrl.value})` : 'none'
}));
const achievements = computed(() => achievementsText.value.split(',').map(a => a.trim()).filter(Boolean));
const avatarInput = ref(null);

const openAvatarUpload = () => {
  avatarInput.value?.click();
};

const handleAvatarUpload = (event) => {
  const file = event.target?.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    avatarUrl.value = reader.result;
  };
  reader.readAsDataURL(file);
};

const logout = () => { auth.logout(); router.push('/login'); };
const saveProfile = async () => {
  await auth.updateProfile({ description: description.value, avatarUrl: avatarUrl.value, achievements: achievements.value });
};
</script>

<style scoped>
.profile-page {
  padding: 32px;
  display: grid;
  grid-template-columns: 1.5fr 1fr;
  gap: 24px;
  color: var(--text-primary);
}
.profile-card,
.achievements-panel {
  background: rgba(0, 0, 0, 0.75);
  border: 1px solid rgba(0, 255, 150, 0.25);
  border-radius: 24px;
  box-shadow: 0 0 40px rgba(0, 255, 150, 0.12);
  padding: 26px;
}
.profile-header {
  display: flex;
  gap: 20px;
  align-items: center;
  margin-bottom: 24px;
}
.avatar {
  width: 96px;
  height: 96px;
  border-radius: 24px;
  background: rgba(0, 255, 150, 0.14);
  border: 1px solid rgba(0, 255, 150, 0.35);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #ffffff;
  font-size: 30px;
  font-weight: 700;
  background-size: cover;
  background-position: center;
}
.profile-info h1 {
  margin: 0 0 8px;
  color: #ffffff;
}
.email,
.status {
  margin: 0;
  color: #9cff9c;
}
.fields {
  display: grid;
  gap: 16px;
}
label {
  display: grid;
  gap: 8px;
  font-size: 14px;
  color: #9cff9c;
}
input,
textarea {
  width: 100%;
  border-radius: 14px;
  border: 1px solid rgba(0, 255, 150, 0.18);
  background: rgba(0, 0, 0, 0.65);
  color: #ffffff;
  padding: 12px 14px;
}
textarea {
  resize: vertical;
}
.buttons {
  display: flex;
  gap: 14px;
  margin-top: 16px;
}
button {
  border: none;
  border-radius: 14px;
  padding: 12px 20px;
  background: linear-gradient(90deg, #00ff96, #00b37e);
  color: #071508;
  cursor: pointer;
  font-weight: 700;
}
button.secondary {
  background: transparent;
  border: 1px solid rgba(0, 255, 150, 0.3);
  color: #9cff9c;
}
.achievements-panel h2 {
  margin: 0 0 18px;
  color: #ffffff;
}
.chips {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}
.chip {
  padding: 10px 14px;
  border-radius: 999px;
  background: rgba(0, 255, 150, 0.14);
  border: 1px solid rgba(0, 255, 150, 0.25);
  color: #9cff9c;
}
.empty {
  color: #5a7a5a;
}
@media (max-width: 960px) {
  .profile-page { grid-template-columns: 1fr; }
}
</style>