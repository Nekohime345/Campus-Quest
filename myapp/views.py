# views.py
from django.shortcuts import render, redirect
from django.contrib.auth import authenticate, login, logout
from django.contrib.auth.models import User
from django.contrib import messages
from .models import Profile, Quiz, QuizAttempt
from .forms import ProfileForm
from django.contrib.auth.decorators import login_required
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
import json
import logging

@login_required
def profile_view(request):
    profile = request.user.profile
    if request.method == 'POST':
        form = ProfileForm(request.POST, request.FILES, instance=profile)
        if form.is_valid():
            form.save()
            messages.success(request, "Profile updated successfully!")
            return redirect('profile')
    else:
        form = ProfileForm(instance=profile)

    return render(request, 'profile.html', {'form': form, 'profile': profile})

def signup_view(request):
    if request.method == 'POST':
        first_name = request.POST.get('first_name')
        last_name = request.POST.get('last_name')
        middle_name = request.POST.get('middle_name')
        phone = request.POST.get('phone')
        email = request.POST.get('email')
        username = request.POST.get('username')
        password = request.POST.get('password')
        confirm_password = request.POST.get('confirm_password')

        if password != confirm_password:
            messages.error(request, "Passwords do not match.")
            return redirect('signup')

        user = User.objects.create_user(
            username=username,
            email=email,
            password=password,
            first_name=first_name,
            last_name=last_name
        )

        if not hasattr(user, 'profile'):
            Profile.objects.create(user=user)

        user.save()

        messages.success(request, "Your account has been created.")
        return redirect('login')

    return render(request, 'signup.html')

def login_view(request):
    if request.method == 'POST':
        username = request.POST.get('username')
        password = request.POST.get('password')
        
        user = authenticate(request, username=username, password=password)
        if user is not None:
            login(request, user)
            return redirect('home')  
        else:
            messages.error(request, "Invalid username or password.")
            return redirect('login')
    
    return render(request, 'login.html')

def logout_view(request):
    logout(request)
    return redirect('login')

def home_view(request):
    return render(request,'home.html')

def overviewbsit_view(request):
    return render(request,'overviewbsit.html')

def quiz_bsit_view(request):
    return render(request, 'quizbsit.html')


logger = logging.getLogger(__name__)

@login_required
@csrf_exempt
def submit_score(request):
    if request.method == 'POST':
        try:
            data = json.loads(request.body)
            logger.info(f"Received data: {data}")

            quiz_name = data.get('quiz_name')
            score = data.get('score')
            correct_answers = data.get('correct_answers')
            incorrect_answers = data.get('incorrect_answers')

            logger.info(f"Received - Quiz: {quiz_name}, Score: {score}, Correct: {correct_answers}, Incorrect: {incorrect_answers}")

            quiz, created = Quiz.objects.get_or_create(name=quiz_name)
            logger.info(f"Quiz fetched or created: {quiz}")

            # Create or update the quiz attempt
            attempt, created = QuizAttempt.objects.update_or_create(
                user=request.user,
                quiz=quiz,
                defaults={
                    'score': score,
                    'correct_answers': correct_answers,
                    'incorrect_answers': incorrect_answers,
                }
            )

            if created:
                logger.info(f"New QuizAttempt created: {attempt}")
            else:
                logger.info(f"Existing QuizAttempt updated: {attempt}")

            return JsonResponse({'status': 'success'}, status=200)

        except Exception as e:
            logger.exception("Error occurred while processing score submission.")
            return JsonResponse({'status': 'error', 'message': str(e)}, status=500)

    logger.error("Invalid request method.")
    return JsonResponse({'status': 'error', 'message': 'Invalid request method.'}, status=405)


@login_required
def quiz_results(request):
    quiz_name = request.GET.get('quiz', 'Unknown')
    score = int(request.GET.get('score', 0))
    correct = int(request.GET.get('correct', 0))
    incorrect = int(request.GET.get('wrong', 0))

    context = {
        'quiz_name': quiz_name,
        'score': score,
        'correct_answers': correct,
        'incorrect_answers': incorrect,
    }
    return render(request, 'scorebsit.html', context)


@login_required
def score_view(request, correct_answers, wrong_answers):
    """Calculates and saves quiz results dynamically."""
    quiz_name = "BSIT"  
    quiz, created = Quiz.objects.get_or_create(name=quiz_name)
    user = request.user

    total_score = correct_answers
    total_questions = correct_answers + wrong_answers
    accuracy = (total_score / total_questions) * 100 if total_questions > 0 else 0

    QuizAttempt.objects.create(
        user=user,
        quiz=quiz,
        score=total_score,
        correct_answers=correct_answers,
        incorrect_answers=wrong_answers
    )

    return JsonResponse({"status": "success", "accuracy": accuracy})


def scorebsit_with_params(request, quiz, score, correct, wrong):
    context = {
        'quiz': quiz,
        'score': score,
        'correct_answers': correct,
        'incorrect_answers': wrong,
    }
    return render(request, 'scorebsit.html', context)

@login_required
def rank_page(request):
    selected_program = request.GET.get('program', 'BSIT')
    quiz = Quiz.objects.get(name=selected_program) 
    
    # Fetch all quiz attempts for the selected quiz, ordered by score descending
    attempts = QuizAttempt.objects.filter(quiz=quiz).order_by('-score')
    
    context = {
        'quiz_name': selected_program,
        'attempts': attempts,
    }
    
    return render(request, 'rank.html', context)

def leaderboard_api(request):
    quiz_name = request.GET.get('quiz', '')
    leaderboard = QuizAttempt.objects.filter(quiz_name=quiz_name).order_by('-score')
    data = {
        "leaderboard": [
            {
                "username": attempt.user.username,
                "score": attempt.score
            }
            for attempt in leaderboard
        ]
    }
    return JsonResponse(data)

@login_required
def quizbitd_results(request):
    quiz_name = request.GET.get('quiz', 'Unknown')
    score = int(request.GET.get('score', 0))
    correct = int(request.GET.get('correct', 0))
    incorrect = int(request.GET.get('wrong', 0))

    context = {
        'quiz_name': quiz_name,
        'score': score,
        'correct_answers': correct,
        'incorrect_answers': incorrect,
    }
    return render(request, 'scorebitd.html', context)


@login_required
def scorebitd_view(request, correct_answers, wrong_answers):
    """Calculates and saves quiz results dynamically."""
    quiz_name = "BIT-D"  
    quiz, created = Quiz.objects.get_or_create(name=quiz_name)
    user = request.user

    total_score = correct_answers
    total_questions = correct_answers + wrong_answers
    accuracy = (total_score / total_questions) * 100 if total_questions > 0 else 0

    QuizAttempt.objects.create(
        user=user,
        quiz=quiz,
        score=total_score,
        correct_answers=correct_answers,
        incorrect_answers=wrong_answers
    )

    return JsonResponse({"status": "success", "accuracy": accuracy})


def scorebitd_with_params(request, quiz, score, correct, wrong):
    context = {
        'quiz': quiz,
        'score': score,
        'correct_answers': correct,
        'incorrect_answers': wrong,
    }
    return render(request, 'scorebitd.html', context)

def bitdrafting_view(request):
    return render(request,'bit-drafting.html')

def quiz_bitd_view(request):
    return render(request, 'quizbit-drafting.html')

@login_required
def quizbitg_results(request):
    quiz_name = request.GET.get('quiz', 'Unknown')
    score = int(request.GET.get('score', 0))
    correct = int(request.GET.get('correct', 0))
    incorrect = int(request.GET.get('wrong', 0))

    context = {
        'quiz_name': quiz_name,
        'score': score,
        'correct_answers': correct,
        'incorrect_answers': incorrect,
    }
    return render(request, 'scorebitg.html', context)


@login_required
def scorebitg_view(request, correct_answers, wrong_answers):
    """Calculates and saves quiz results dynamically."""
    quiz_name = "BIT-G"  
    quiz, created = Quiz.objects.get_or_create(name=quiz_name)
    user = request.user

    total_score = correct_answers
    total_questions = correct_answers + wrong_answers
    accuracy = (total_score / total_questions) * 100 if total_questions > 0 else 0

    QuizAttempt.objects.create(
        user=user,
        quiz=quiz,
        score=total_score,
        correct_answers=correct_answers,
        incorrect_answers=wrong_answers
    )

    return JsonResponse({"status": "success", "accuracy": accuracy})


def scorebitg_with_params(request, quiz, score, correct, wrong):
    context = {
        'quiz': quiz,
        'score': score,
        'correct_answers': correct,
        'incorrect_answers': wrong,
    }
    return render(request, 'scorebitg.html', context)

def bitgarments_view(request):
    return render(request,'bit-garments.html')

def quiz_bitg_view(request):
    return render(request, 'quizbit-garments.html')

@login_required
def quizbitc_results(request):
    quiz_name = request.GET.get('quiz', 'Unknown')
    score = int(request.GET.get('score', 0))
    correct = int(request.GET.get('correct', 0))
    incorrect = int(request.GET.get('wrong', 0))

    context = {
        'quiz_name': quiz_name,
        'score': score,
        'correct_answers': correct,
        'incorrect_answers': incorrect,
    }
    return render(request, 'scorebitc.html', context)


@login_required
def scorebitc_view(request, correct_answers, wrong_answers):
    """Calculates and saves quiz results dynamically."""
    quiz_name = "BIT-C"  
    quiz, created = Quiz.objects.get_or_create(name=quiz_name)
    user = request.user

    total_score = correct_answers
    total_questions = correct_answers + wrong_answers
    accuracy = (total_score / total_questions) * 100 if total_questions > 0 else 0

    QuizAttempt.objects.create(
        user=user,
        quiz=quiz,
        score=total_score,
        correct_answers=correct_answers,
        incorrect_answers=wrong_answers
    )

    return JsonResponse({"status": "success", "accuracy": accuracy})


def scorebitc_with_params(request, quiz, score, correct, wrong):
    context = {
        'quiz': quiz,
        'score': score,
        'correct_answers': correct,
        'incorrect_answers': wrong,
    }
    return render(request, 'scorebitc.html', context)

def bitcomputer_view(request):
    return render(request,'bit-computer-tech.html')

def quiz_bitc_view(request):
    return render(request, 'quizbit-comptech.html')

@login_required
def quizbita_results(request):
    quiz_name = request.GET.get('quiz', 'Unknown')
    score = int(request.GET.get('score', 0))
    correct = int(request.GET.get('correct', 0))
    incorrect = int(request.GET.get('wrong', 0))

    context = {
        'quiz_name': quiz_name,
        'score': score,
        'correct_answers': correct,
        'incorrect_answers': incorrect,
    }
    return render(request, 'scorebita.html', context)


@login_required
def scorebita_view(request, correct_answers, wrong_answers):
    """Calculates and saves quiz results dynamically."""
    quiz_name = "BIT-A"  
    quiz, created = Quiz.objects.get_or_create(name=quiz_name)
    user = request.user

    total_score = correct_answers
    total_questions = correct_answers + wrong_answers
    accuracy = (total_score / total_questions) * 100 if total_questions > 0 else 0

    QuizAttempt.objects.create(
        user=user,
        quiz=quiz,
        score=total_score,
        correct_answers=correct_answers,
        incorrect_answers=wrong_answers
    )

    return JsonResponse({"status": "success", "accuracy": accuracy})


def scorebita_with_params(request, quiz, score, correct, wrong):
    context = {
        'quiz': quiz,
        'score': score,
        'correct_answers': correct,
        'incorrect_answers': wrong,
    }
    return render(request, 'scorebita.html', context)

def bitautomotive_view(request):
    return render(request,'bit-automotive.html')

def quiz_bita_view(request):
    return render(request, 'quizbit-automotive.html')

@login_required
def quizbite_results(request):
    quiz_name = request.GET.get('quiz', 'Unknown')
    score = int(request.GET.get('score', 0))
    correct = int(request.GET.get('correct', 0))
    incorrect = int(request.GET.get('wrong', 0))

    context = {
        'quiz_name': quiz_name,
        'score': score,
        'correct_answers': correct,
        'incorrect_answers': incorrect,
    }
    return render(request, 'scorebite.html', context)


@login_required
def scorebite_view(request, correct_answers, wrong_answers):
    """Calculates and saves quiz results dynamically."""
    quiz_name = "BIT-E"  
    quiz, created = Quiz.objects.get_or_create(name=quiz_name)
    user = request.user

    total_score = correct_answers
    total_questions = correct_answers + wrong_answers
    accuracy = (total_score / total_questions) * 100 if total_questions > 0 else 0

    QuizAttempt.objects.create(
        user=user,
        quiz=quiz,
        score=total_score,
        correct_answers=correct_answers,
        incorrect_answers=wrong_answers
    )

    return JsonResponse({"status": "success", "accuracy": accuracy})


def scorebite_with_params(request, quiz, score, correct, wrong):
    context = {
        'quiz': quiz,
        'score': score,
        'correct_answers': correct,
        'incorrect_answers': wrong,
    }
    return render(request, 'scorebite.html', context)

def bitelectronics_view(request):
    return render(request,'bit-electronics.html')

def quiz_bite_view(request):
    return render(request, 'quizbit-electronics.html')

@login_required
def quizbsie_results(request):
    quiz_name = request.GET.get('quiz', 'Unknown')
    score = int(request.GET.get('score', 0))
    correct = int(request.GET.get('correct', 0))
    incorrect = int(request.GET.get('wrong', 0))

    context = {
        'quiz_name': quiz_name,
        'score': score,
        'correct_answers': correct,
        'incorrect_answers': incorrect,
    }
    return render(request, 'scorebsie.html', context)

@login_required
def scorebsie_view(request, correct_answers, wrong_answers):
    """Calculates and saves quiz results dynamically."""
    quiz_name = "BSIE"  
    quiz, created = Quiz.objects.get_or_create(name=quiz_name)
    user = request.user

    total_score = correct_answers
    total_questions = correct_answers + wrong_answers
    accuracy = (total_score / total_questions) * 100 if total_questions > 0 else 0

    QuizAttempt.objects.create(
        user=user,
        quiz=quiz,
        score=total_score,
        correct_answers=correct_answers,
        incorrect_answers=wrong_answers
    )

    return JsonResponse({"status": "success", "accuracy": accuracy})


def scorebsie_with_params(request, quiz, score, correct, wrong):
    context = {
        'quiz': quiz,
        'score': score,
        'correct_answers': correct,
        'incorrect_answers': wrong,
    }
    return render(request, 'scorebsie.html', context)

def bsie_view(request):
    return render(request,'bsie.html')

def quiz_bsie_view(request):
    return render(request, 'quiz-bsie.html')

@login_required
def quizbtled_results(request):
    quiz_name = request.GET.get('quiz', 'Unknown')
    score = int(request.GET.get('score', 0))
    correct = int(request.GET.get('correct', 0))
    incorrect = int(request.GET.get('wrong', 0))

    context = {
        'quiz_name': quiz_name,
        'score': score,
        'correct_answers': correct,
        'incorrect_answers': incorrect,
    }
    return render(request, 'scorebtled.html', context)

@login_required
def scorebtled_view(request, correct_answers, wrong_answers):
    """Calculates and saves quiz results dynamically."""
    quiz_name = "BTLED"  
    quiz, created = Quiz.objects.get_or_create(name=quiz_name)
    user = request.user

    total_score = correct_answers
    total_questions = correct_answers + wrong_answers
    accuracy = (total_score / total_questions) * 100 if total_questions > 0 else 0

    QuizAttempt.objects.create(
        user=user,
        quiz=quiz,
        score=total_score,
        correct_answers=correct_answers,
        incorrect_answers=wrong_answers
    )

    return JsonResponse({"status": "success", "accuracy": accuracy})


def scorebtled_with_params(request, quiz, score, correct, wrong):
    context = {
        'quiz': quiz,
        'score': score,
        'correct_answers': correct,
        'incorrect_answers': wrong,
    }
    return render(request, 'scorebtled.html', context)

def btled_view(request):
    return render(request,'btled.html')

def quiz_btled_view(request):
    return render(request, 'quiz-btled.html')

@login_required
def quizbsed_results(request):
    quiz_name = request.GET.get('quiz', 'Unknown')
    score = int(request.GET.get('score', 0))
    correct = int(request.GET.get('correct', 0))
    incorrect = int(request.GET.get('wrong', 0))

    context = {
        'quiz_name': quiz_name,
        'score': score,
        'correct_answers': correct,
        'incorrect_answers': incorrect,
    }
    return render(request, 'scorebsed.html', context)

@login_required
def scorebsed_view(request, correct_answers, wrong_answers):
    """Calculates and saves quiz results dynamically."""
    quiz_name = "BSED"  
    quiz, created = Quiz.objects.get_or_create(name=quiz_name)
    user = request.user

    total_score = correct_answers
    total_questions = correct_answers + wrong_answers
    accuracy = (total_score / total_questions) * 100 if total_questions > 0 else 0

    QuizAttempt.objects.create(
        user=user,
        quiz=quiz,
        score=total_score,
        correct_answers=correct_answers,
        incorrect_answers=wrong_answers
    )

    return JsonResponse({"status": "success", "accuracy": accuracy})


def scorebsed_with_params(request, quiz, score, correct, wrong):
    context = {
        'quiz': quiz,
        'score': score,
        'correct_answers': correct,
        'incorrect_answers': wrong,
    }
    return render(request, 'scorebsed.html', context)

def bsed_view(request):
    return render(request,'bsed.html')

def quiz_bsed_view(request):
    return render(request, 'quiz-bsed.html')

@login_required
def quizbeed_results(request):
    quiz_name = request.GET.get('quiz', 'Unknown')
    score = int(request.GET.get('score', 0))
    correct = int(request.GET.get('correct', 0))
    incorrect = int(request.GET.get('wrong', 0))

    context = {
        'quiz_name': quiz_name,
        'score': score,
        'correct_answers': correct,
        'incorrect_answers': incorrect,
    }
    return render(request, 'scorebeed.html', context)

@login_required
def scorebeed_view(request, correct_answers, wrong_answers):
    """Calculates and saves quiz results dynamically."""
    quiz_name = "BEED"  
    quiz, created = Quiz.objects.get_or_create(name=quiz_name)
    user = request.user

    total_score = correct_answers
    total_questions = correct_answers + wrong_answers
    accuracy = (total_score / total_questions) * 100 if total_questions > 0 else 0

    QuizAttempt.objects.create(
        user=user,
        quiz=quiz,
        score=total_score,
        correct_answers=correct_answers,
        incorrect_answers=wrong_answers
    )

    return JsonResponse({"status": "success", "accuracy": accuracy})


def scorebeed_with_params(request, quiz, score, correct, wrong):
    context = {
        'quiz': quiz,
        'score': score,
        'correct_answers': correct,
        'incorrect_answers': wrong,
    }
    return render(request, 'scorebeed.html', context)

def beed_view(request):
    return render(request,'beed.html')

def quiz_beed_view(request):
    return render(request, 'quiz-beed.html')

@login_required
def quizbstm_results(request):
    quiz_name = request.GET.get('quiz', 'Unknown')
    score = int(request.GET.get('score', 0))
    correct = int(request.GET.get('correct', 0))
    incorrect = int(request.GET.get('wrong', 0))

    context = {
        'quiz_name': quiz_name,
        'score': score,
        'correct_answers': correct,
        'incorrect_answers': incorrect,
    }
    return render(request, 'scorebstm.html', context)

@login_required
def scorebstm_view(request, correct_answers, wrong_answers):
    """Calculates and saves quiz results dynamically."""
    quiz_name = "BSTM"  
    quiz, created = Quiz.objects.get_or_create(name=quiz_name)
    user = request.user

    total_score = correct_answers
    total_questions = correct_answers + wrong_answers
    accuracy = (total_score / total_questions) * 100 if total_questions > 0 else 0

    QuizAttempt.objects.create(
        user=user,
        quiz=quiz,
        score=total_score,
        correct_answers=correct_answers,
        incorrect_answers=wrong_answers
    )

    return JsonResponse({"status": "success", "accuracy": accuracy})


def scorebstm_with_params(request, quiz, score, correct, wrong):
    context = {
        'quiz': quiz,
        'score': score,
        'correct_answers': correct,
        'incorrect_answers': wrong,
    }
    return render(request, 'scorebstm.html', context)

def bstm_view(request):
    return render(request,'bstm.html')

def quiz_bstm_view(request):
    return render(request, 'quiz-bstm.html')

@login_required
def quizbshm_results(request):
    quiz_name = request.GET.get('quiz', 'Unknown')
    score = int(request.GET.get('score', 0))
    correct = int(request.GET.get('correct', 0))
    incorrect = int(request.GET.get('wrong', 0))

    context = {
        'quiz_name': quiz_name,
        'score': score,
        'correct_answers': correct,
        'incorrect_answers': incorrect,
    }
    return render(request, 'scorebshm.html', context)

@login_required
def scorebshm_view(request, correct_answers, wrong_answers):
    """Calculates and saves quiz results dynamically."""
    quiz_name = "BSHM"  
    quiz, created = Quiz.objects.get_or_create(name=quiz_name)
    user = request.user

    total_score = correct_answers
    total_questions = correct_answers + wrong_answers
    accuracy = (total_score / total_questions) * 100 if total_questions > 0 else 0

    QuizAttempt.objects.create(
        user=user,
        quiz=quiz,
        score=total_score,
        correct_answers=correct_answers,
        incorrect_answers=wrong_answers
    )

    return JsonResponse({"status": "success", "accuracy": accuracy})


def scorebshm_with_params(request, quiz, score, correct, wrong):
    context = {
        'quiz': quiz,
        'score': score,
        'correct_answers': correct,
        'incorrect_answers': wrong,
    }
    return render(request, 'scorebshm.html', context)

def bshm_view(request):
    return render(request,'bshm.html')

def quiz_bshm_view(request):
    return render(request, 'quiz-bshm.html')

@login_required
def quizbael_results(request):
    quiz_name = request.GET.get('quiz', 'Unknown')
    score = int(request.GET.get('score', 0))
    correct = int(request.GET.get('correct', 0))
    incorrect = int(request.GET.get('wrong', 0))

    context = {
        'quiz_name': quiz_name,
        'score': score,
        'correct_answers': correct,
        'incorrect_answers': incorrect,
    }
    return render(request, 'scorebael.html', context)

@login_required
def scorebael_view(request, correct_answers, wrong_answers):
    """Calculates and saves quiz results dynamically."""
    quiz_name = "BAEL"  
    quiz, created = Quiz.objects.get_or_create(name=quiz_name)
    user = request.user

    total_score = correct_answers
    total_questions = correct_answers + wrong_answers
    accuracy = (total_score / total_questions) * 100 if total_questions > 0 else 0

    QuizAttempt.objects.create(
        user=user,
        quiz=quiz,
        score=total_score,
        correct_answers=correct_answers,
        incorrect_answers=wrong_answers
    )

    return JsonResponse({"status": "success", "accuracy": accuracy})


def scorebael_with_params(request, quiz, score, correct, wrong):
    context = {
        'quiz': quiz,
        'score': score,
        'correct_answers': correct,
        'incorrect_answers': wrong,
    }
    return render(request, 'scorebael.html', context)

def bael_view(request):
    return render(request,'bael.html')

def quiz_bael_view(request):
    return render(request, 'quiz-bael.html')

@login_required
def quizbalit_results(request):
    quiz_name = request.GET.get('quiz', 'Unknown')
    score = int(request.GET.get('score', 0))
    correct = int(request.GET.get('correct', 0))
    incorrect = int(request.GET.get('wrong', 0))

    context = {
        'quiz_name': quiz_name,
        'score': score,
        'correct_answers': correct,
        'incorrect_answers': incorrect,
    }
    return render(request, 'scorebalit.html', context)

@login_required
def scorebalit_view(request, correct_answers, wrong_answers):
    """Calculates and saves quiz results dynamically."""
    quiz_name = "BALIT"  
    quiz, created = Quiz.objects.get_or_create(name=quiz_name)
    user = request.user

    total_score = correct_answers
    total_questions = correct_answers + wrong_answers
    accuracy = (total_score / total_questions) * 100 if total_questions > 0 else 0

    QuizAttempt.objects.create(
        user=user,
        quiz=quiz,
        score=total_score,
        correct_answers=correct_answers,
        incorrect_answers=wrong_answers
    )

    return JsonResponse({"status": "success", "accuracy": accuracy})


def scorebalit_with_params(request, quiz, score, correct, wrong):
    context = {
        'quiz': quiz,
        'score': score,
        'correct_answers': correct,
        'incorrect_answers': wrong,
    }
    return render(request, 'scorebalit.html', context)

def balit_view(request):
    return render(request,'balit.html')

def quiz_balit_view(request):
    return render(request, 'quiz-balit.html')

@login_required
def quizbsp_results(request):
    quiz_name = request.GET.get('quiz', 'Unknown')
    score = int(request.GET.get('score', 0))
    correct = int(request.GET.get('correct', 0))
    incorrect = int(request.GET.get('wrong', 0))

    context = {
        'quiz_name': quiz_name,
        'score': score,
        'correct_answers': correct,
        'incorrect_answers': incorrect,
    }
    return render(request, 'scorebsp.html', context)

@login_required
def scorebsp_view(request, correct_answers, wrong_answers):
    """Calculates and saves quiz results dynamically."""
    quiz_name = "BSP"  
    quiz, created = Quiz.objects.get_or_create(name=quiz_name)
    user = request.user

    total_score = correct_answers
    total_questions = correct_answers + wrong_answers
    accuracy = (total_score / total_questions) * 100 if total_questions > 0 else 0

    QuizAttempt.objects.create(
        user=user,
        quiz=quiz,
        score=total_score,
        correct_answers=correct_answers,
        incorrect_answers=wrong_answers
    )

    return JsonResponse({"status": "success", "accuracy": accuracy})


def scorebsp_with_params(request, quiz, score, correct, wrong):
    context = {
        'quiz': quiz,
        'score': score,
        'correct_answers': correct,
        'incorrect_answers': wrong,
    }
    return render(request, 'scorebsp.html', context)

def bsp_view(request):
    return render(request,'bsp.html')

def quiz_bsp_view(request):
    return render(request, 'quiz-bsp.html')

@login_required
def quizbsa_results(request):
    quiz_name = request.GET.get('quiz', 'Unknown')
    score = int(request.GET.get('score', 0))
    correct = int(request.GET.get('correct', 0))
    incorrect = int(request.GET.get('wrong', 0))

    context = {
        'quiz_name': quiz_name,
        'score': score,
        'correct_answers': correct,
        'incorrect_answers': incorrect,
    }
    return render(request, 'scorebsa.html', context)

@login_required
def scorebsa_view(request, correct_answers, wrong_answers):
    """Calculates and saves quiz results dynamically."""
    quiz_name = "BSA"  
    quiz, created = Quiz.objects.get_or_create(name=quiz_name)
    user = request.user

    total_score = correct_answers
    total_questions = correct_answers + wrong_answers
    accuracy = (total_score / total_questions) * 100 if total_questions > 0 else 0

    QuizAttempt.objects.create(
        user=user,
        quiz=quiz,
        score=total_score,
        correct_answers=correct_answers,
        incorrect_answers=wrong_answers
    )

    return JsonResponse({"status": "success", "accuracy": accuracy})


def scorebsa_with_params(request, quiz, score, correct, wrong):
    context = {
        'quiz': quiz,
        'score': score,
        'correct_answers': correct,
        'incorrect_answers': wrong,
    }
    return render(request, 'scorebsa.html', context)

def bsa_view(request):
    return render(request,'bsa.html')

def quiz_bsa_view(request):
    return render(request, 'quiz-bsa.html')

@login_required
def quizbsf_results(request):
    quiz_name = request.GET.get('quiz', 'Unknown')
    score = int(request.GET.get('score', 0))
    correct = int(request.GET.get('correct', 0))
    incorrect = int(request.GET.get('wrong', 0))

    context = {
        'quiz_name': quiz_name,
        'score': score,
        'correct_answers': correct,
        'incorrect_answers': incorrect,
    }
    return render(request, 'scorebsf.html', context)

@login_required
def scorebsf_view(request, correct_answers, wrong_answers):
    """Calculates and saves quiz results dynamically."""
    quiz_name = "BSF"  
    quiz, created = Quiz.objects.get_or_create(name=quiz_name)
    user = request.user

    total_score = correct_answers
    total_questions = correct_answers + wrong_answers
    accuracy = (total_score / total_questions) * 100 if total_questions > 0 else 0

    QuizAttempt.objects.create(
        user=user,
        quiz=quiz,
        score=total_score,
        correct_answers=correct_answers,
        incorrect_answers=wrong_answers
    )

    return JsonResponse({"status": "success", "accuracy": accuracy})


def scorebsf_with_params(request, quiz, score, correct, wrong):
    context = {
        'quiz': quiz,
        'score': score,
        'correct_answers': correct,
        'incorrect_answers': wrong,
    }
    return render(request, 'scorebsf.html', context)

def bsf_view(request):
    return render(request,'bsf.html')

def quiz_bsf_view(request):
    return render(request, 'quiz-bsf.html')

@login_required
def quizbses_results(request):
    quiz_name = request.GET.get('quiz', 'Unknown')
    score = int(request.GET.get('score', 0))
    correct = int(request.GET.get('correct', 0))
    incorrect = int(request.GET.get('wrong', 0))

    context = {
        'quiz_name': quiz_name,
        'score': score,
        'correct_answers': correct,
        'incorrect_answers': incorrect,
    }
    return render(request, 'scorebses.html', context)

@login_required
def scorebses_view(request, correct_answers, wrong_answers):
    """Calculates and saves quiz results dynamically."""
    quiz_name = "BSES"  
    quiz, created = Quiz.objects.get_or_create(name=quiz_name)
    user = request.user

    total_score = correct_answers
    total_questions = correct_answers + wrong_answers
    accuracy = (total_score / total_questions) * 100 if total_questions > 0 else 0

    QuizAttempt.objects.create(
        user=user,
        quiz=quiz,
        score=total_score,
        correct_answers=correct_answers,
        incorrect_answers=wrong_answers
    )

    return JsonResponse({"status": "success", "accuracy": accuracy})


def scorebses_with_params(request, quiz, score, correct, wrong):
    context = {
        'quiz': quiz,
        'score': score,
        'correct_answers': correct,
        'incorrect_answers': wrong,
    }
    return render(request, 'scorebses.html', context)

def bses_view(request):
    return render(request,'bses.html')

def quiz_bses_view(request):
    return render(request, 'quiz-bses.html')
def campusMap(request):
    return render(request, 'index.html')
