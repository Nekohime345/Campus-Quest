from ._shared import *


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
