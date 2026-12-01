# admin.py
from django.contrib import admin
from .models import Profile, Quiz, QuizAttempt

admin.site.register(Profile)
admin.site.register(Quiz)
admin.site.register(QuizAttempt)
