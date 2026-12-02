from ._shared import *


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
