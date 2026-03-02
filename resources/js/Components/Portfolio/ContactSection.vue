<script setup>
import { ref } from 'vue';

const emit = defineEmits(['submit']);

const formData = ref({
  name: '',
  email: '',
  message: ''
});

const isSubmitting = ref(false);

const handleSubmit = async () => {
  if (!formData.value.name || !formData.value.email || !formData.value.message) {
    alert('Please fill in all fields');
    return;
  }

  isSubmitting.value = true;
  
  try {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    emit('submit', { ...formData.value });
    
    // Reset form
    formData.value = {
      name: '',
      email: '',
      message: ''
    };
    
    alert('Message sent successfully!');
  } catch (error) {
    alert('Error sending message. Please try again.');
  } finally {
    isSubmitting.value = false;
  }
};

const contactDetails = [
  {
    icon: '📧',
    label: 'Email',
    value: 'shane@shanebell.dev',
    link: 'mailto:shane@shanebell.dev'
  },
  {
    icon: '💼',
    label: 'LinkedIn',
    value: 'linkedin.com/in/shanebell',
    link: 'https://linkedin.com/in/shanebell'
  },
  {
    icon: '🐙',
    label: 'GitHub',
    value: 'github.com/shanebell',
    link: 'https://github.com/shanebell'
  }
];
</script>

<template>
  <div class="max-w-screen-xl mx-auto px-6">
    <!-- Section Header -->
    <div class="text-center mb-16">
      <h2 class="text-4xl font-semibold text-slate-900 mb-4">
        Get In Touch
      </h2>
      <p class="text-xl text-slate-600 max-w-2xl mx-auto">
        Ready to start your next project? Let's discuss how I can help bring your ideas to life.
      </p>
    </div>

    <!-- Contact Content -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-12">
      <!-- Contact Details -->
      <div>
        <h3 class="text-2xl font-semibold text-slate-900 mb-6">
          Let's Connect
        </h3>
        <p class="text-slate-600 mb-8 leading-relaxed">
          I'm passionate about creating digital solutions that drive business growth. Whether you need a custom web application, e-commerce platform, or business automation solution, let's discuss how I can help bring your vision to life.
        </p>

        <!-- Contact Items -->
        <div class="space-y-6">
          <div
            v-for="(contact, index) in contactDetails"
            :key="index"
            class="flex items-start space-x-4"
          >
            <div class="w-12 h-12 bg-[#512FEB]/15 rounded-lg flex items-center justify-center text-2xl">
              {{ contact.icon }}
            </div>
            <div>
              <h4 class="text-slate-900 font-medium mb-1">
                {{ contact.label }}
              </h4>
              <a
                :href="contact.link"
                class="text-slate-600 hover:text-[#512FEB] transition-colors duration-200"
              >
                {{ contact.value }}
              </a>
            </div>
          </div>
        </div>
      </div>

      <!-- Contact Form -->
      <div class="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm">
        <h3 class="text-2xl font-semibold text-slate-900 mb-6">
          Send a Message
        </h3>
        
        <form @submit.prevent="handleSubmit" class="space-y-6">
          <!-- Name Field -->
          <div>
            <label for="name" class="block text-slate-700 font-medium mb-2">
              Name
            </label>
            <input
              id="name"
              v-model="formData.name"
              type="text"
              required
              class="w-full bg-slate-50 rounded-xl px-4 py-3 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#512FEB] border border-slate-200"
              placeholder="Your name"
            />
          </div>

          <!-- Email Field -->
          <div>
            <label for="email" class="block text-slate-700 font-medium mb-2">
              Email
            </label>
            <input
              id="email"
              v-model="formData.email"
              type="email"
              required
              class="w-full bg-slate-50 rounded-xl px-4 py-3 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#512FEB] border border-slate-200"
              placeholder="your@email.com"
            />
          </div>

          <!-- Message Field -->
          <div>
            <label for="message" class="block text-slate-700 font-medium mb-2">
              Message
            </label>
            <textarea
              id="message"
              v-model="formData.message"
              rows="5"
              required
              class="w-full bg-slate-50 rounded-xl px-4 py-3 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#512FEB] border border-slate-200 resize-none"
              placeholder="Tell me about your project..."
            ></textarea>
          </div>

          <!-- Submit Button -->
          <button
            type="submit"
            :disabled="isSubmitting"
            class="w-full bg-[#512FEB] hover:bg-[#6440F2] disabled:bg-[#512FEB]/50 text-white px-6 py-3 rounded-xl font-medium transition-all duration-200 flex items-center justify-center space-x-2"
          >
            <span v-if="isSubmitting">Sending...</span>
            <span v-else>Send Message</span>
            <svg v-if="!isSubmitting" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"></path>
            </svg>
          </button>
        </form>
      </div>
    </div>
  </div>
</template>
