"""Shared dependencies for the app's view modules."""

import json
import logging

from django.contrib import messages
from django.contrib.auth import authenticate, login, logout
from django.contrib.auth.decorators import login_required
from django.contrib.auth.models import User
from django.http import JsonResponse
from django.shortcuts import redirect, render
from django.views.decorators.csrf import csrf_exempt

from ..forms import ProfileForm
from ..models import Profile, Quiz, QuizAttempt

logger = logging.getLogger("myapp.views")
