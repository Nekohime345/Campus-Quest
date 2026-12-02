from ._shared import *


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
