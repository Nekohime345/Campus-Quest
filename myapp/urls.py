from django.urls import path
from . import views

urlpatterns = [
    path('', views.campusMap, name='index'),
    path('login/', views.login_view, name='login'),
    path('signup/', views.signup_view, name='signup'),
    path('home/', views.home_view, name='home'),
    path('logout/', views.logout_view, name='logout'),
    path('profile/', views.profile_view, name='profile'),
    #bsit
    path('overviewbsit/', views.overviewbsit_view, name='overviewbsit'),
    path('quiz/bsit/', views.quiz_bsit_view, name='quizbsit'),
    path('scorebsit/', views.quiz_results, name='scorebsit'), 
    path('scorebsit/<str:quiz>/<int:score>/<int:correct>/<int:wrong>/', views.scorebsit_with_params, name='scorebsit_with_params'),
    path('scorebsit.html', views.quiz_results, name='scorebsit_html'),
    path('submit_score/', views.submit_score, name='submit_score'),
    path('rank/', views.rank_page, name='rank_page'),
    path('api/leaderboard/', views.leaderboard_api, name='leaderboard_api'),
    #bit drafting
    path('scorebitd/', views.quizbitd_results, name='scorebitd'), 
    path('scorebitd/<str:quiz>/<int:score>/<int:correct>/<int:wrong>/', views.scorebitd_with_params, name='scorebitd_with_params'),
    path('scorebitd.html', views.quizbitd_results, name='scorebitd_html'),
    path('bit-drafting/', views.bitdrafting_view, name='bit-drafting'),
    path('quiz/bitdrafting/', views.quiz_bitd_view, name='quizbit-drafting'),
    #bit grafting
    path('scorebitg/', views.quizbitg_results, name='scorebitg'), 
    path('scorebitg/<str:quiz>/<int:score>/<int:correct>/<int:wrong>/', views.scorebitg_with_params, name='scorebitd_with_params'),
    path('scorebitg.html', views.quizbitg_results, name='scorebitg'),
    path('bit-garments/', views.bitgarments_view, name='bit-garments'),
    path('quiz/bitgarments/', views.quiz_bitg_view, name='quizbit-garments'),
    #bit computer
    path('scorebitc/', views.quizbitc_results, name='scorebitc'), 
    path('scorebitc/<str:quiz>/<int:score>/<int:correct>/<int:wrong>/', views.scorebitc_with_params, name='scorebitc_with_params'),
    path('scorebitc.html', views.quizbitc_results, name='scorebitc'),
    path('bit-computer/', views.bitcomputer_view, name='bit-computer'),
    path('quiz/bitcomputer/', views.quiz_bitc_view, name='quizbit-computer'),
    #bit automotive
    path('scorebita/', views.quizbita_results, name='scorebita'), 
    path('scorebita/<str:quiz>/<int:score>/<int:correct>/<int:wrong>/', views.scorebita_with_params, name='scorebita_with_params'),
    path('scorebita.html', views.quizbita_results, name='scorebita'),
    path('bit-automotive/', views.bitautomotive_view, name='bit-automotive'),
    path('quiz/bitautomotive/', views.quiz_bita_view, name='quizbit-automotive'),
    #bit electronics
    path('scorebite/', views.quizbite_results, name='scorebite'), 
    path('scorebite/<str:quiz>/<int:score>/<int:correct>/<int:wrong>/', views.scorebite_with_params, name='scorebite_with_params'),
    path('scorebite.html', views.quizbite_results, name='scorebite'),
    path('bit-electronics/', views.bitelectronics_view, name='bit-electronics'),
    path('quiz/bitelectronics/', views.quiz_bite_view, name='quizbit-electronics'),
    #bsie
    path('scorebsie/', views.quizbsie_results, name='scorebsie'), 
    path('scorebsie/<str:quiz>/<int:score>/<int:correct>/<int:wrong>/', views.scorebsie_with_params, name='scorebsie_with_params'),
    path('scorebsie.html', views.quizbsie_results, name='scorebsie'),
    path('bsie/', views.bsie_view, name='bsie'),
    path('quiz/bsie/', views.quiz_bsie_view, name='quiz-bsie'),
    #btled
    path('scorebtled/', views.quizbtled_results, name='scorebtled'), 
    path('scorebtled/<str:quiz>/<int:score>/<int:correct>/<int:wrong>/', views.scorebtled_with_params, name='scorebtled_with_params'),
    path('scorebtled.html', views.quizbtled_results, name='scorebtled'),
    path('btled/', views.btled_view, name='btled'),
    path('quiz/btled/', views.quiz_btled_view, name='quiz-btled'),
    #bsed
    path('scorebsed/', views.quizbsed_results, name='scorebsed'), 
    path('scorebsed/<str:quiz>/<int:score>/<int:correct>/<int:wrong>/', views.scorebsed_with_params, name='scorebsed_with_params'),
    path('scorebsed.html', views.quizbsed_results, name='scorebsed'),
    path('bsed/', views.bsed_view, name='bsed'),
    path('quiz/bsed/', views.quiz_bsed_view, name='quiz-bsed'),
    #beed
    path('scorebeed/', views.quizbeed_results, name='scorebeed'), 
    path('scorebeed/<str:quiz>/<int:score>/<int:correct>/<int:wrong>/', views.scorebeed_with_params, name='scorebeed_with_params'),
    path('scorebeed.html', views.quizbeed_results, name='scorebeed'),
    path('beed/', views.beed_view, name='beed'),
    path('quiz/beed/', views.quiz_beed_view, name='quiz-beed'),
    #bstm
    path('scorebstm/', views.quizbstm_results, name='scorebstm'), 
    path('scorebstm/<str:quiz>/<int:score>/<int:correct>/<int:wrong>/', views.scorebstm_with_params, name='scorebstm_with_params'),
    path('scorebstm.html', views.quizbstm_results, name='scorebstm'),
    path('bstm/', views.bstm_view, name='bstm'),
    path('quiz/bstm/', views.quiz_bstm_view, name='quiz-bstm'),
    #bshm
    path('scorebshm/', views.quizbshm_results, name='scorebshm'), 
    path('scorebshm/<str:quiz>/<int:score>/<int:correct>/<int:wrong>/', views.scorebshm_with_params, name='scorebshm_with_params'),
    path('scorebshm.html', views.quizbshm_results, name='scorebshm'),
    path('bshm/', views.bshm_view, name='bshm'),
    path('quiz/bshm/', views.quiz_bshm_view, name='quiz-bshm'),
    #bael
    path('scorebael/', views.quizbael_results, name='scorebael'), 
    path('scorebael/<str:quiz>/<int:score>/<int:correct>/<int:wrong>/', views.scorebael_with_params, name='scorebael_with_params'),
    path('scorebael.html', views.quizbael_results, name='scorebael'),
    path('bael/', views.bael_view, name='bael'),
    path('quiz/bael/', views.quiz_bael_view, name='quiz-bael'),
    #balit
    path('scorebalit/', views.quizbalit_results, name='scorebalit'), 
    path('scorebalit/<str:quiz>/<int:score>/<int:correct>/<int:wrong>/', views.scorebalit_with_params, name='scorebalit_with_params'),
    path('scorebalit.html', views.quizbalit_results, name='scorebalit'),
    path('balit/', views.balit_view, name='balit'),
    path('quiz/balit/', views.quiz_balit_view, name='quiz-balit'),
    #bsp
    path('scorebsp/', views.quizbsp_results, name='scorebsp'), 
    path('scorebsp/<str:quiz>/<int:score>/<int:correct>/<int:wrong>/', views.scorebsp_with_params, name='scorebsp_with_params'),
    path('scorebsp.html', views.quizbsp_results, name='scorebsp'),
    path('bsp/', views.bsp_view, name='bsp'),
    path('quiz/bsp/', views.quiz_bsp_view, name='quiz-bsp'),
    #bsa
    path('scorebsa/', views.quizbsa_results, name='scorebsa'), 
    path('scorebsa/<str:quiz>/<int:score>/<int:correct>/<int:wrong>/', views.scorebsa_with_params, name='scorebsa_with_params'),
    path('scorebsa.html', views.quizbsa_results, name='scorebsa'),
    path('bsa/', views.bsa_view, name='bsa'),
    path('quiz/bsa/', views.quiz_bsa_view, name='quiz-bsa'),
    #bsf
    path('scorebsf/', views.quizbsf_results, name='scorebsf'), 
    path('scorebsf/<str:quiz>/<int:score>/<int:correct>/<int:wrong>/', views.scorebsf_with_params, name='scorebsf_with_params'),
    path('scorebsf.html', views.quizbsf_results, name='scorebsf'),
    path('bsf/', views.bsf_view, name='bsf'),
    path('quiz/bsf/', views.quiz_bsf_view, name='quiz-bsf'),
    #bses
    path('scorebses/', views.quizbses_results, name='scorebses'), 
    path('scorebses/<str:quiz>/<int:score>/<int:correct>/<int:wrong>/', views.scorebses_with_params, name='scorebses_with_params'),
    path('scorebses.html', views.quizbses_results, name='scorebses'),
    path('bses/', views.bses_view, name='bses'),
    path('quiz/bses/', views.quiz_bses_view, name='quiz-bses'),
    #Campus Map
    path('campusMap/', views.campusMap, name='campusMap')
]
