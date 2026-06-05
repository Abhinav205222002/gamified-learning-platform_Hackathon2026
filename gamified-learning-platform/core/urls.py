from django.contrib import admin
from django.urls import path,include
from django.shortcuts import render


def dashboard(request):
    return render(request,"dashboard.html")

def leaderboard(request):
    return render(request,"leaderboard.html")

def quiz(request):
    return render(request,"quiz.html")

def profile(request):
    return render(request,"profile.html")

def analytics(request):
    return render(request,"analytics.html")

def learning(request):
    return render(request,"learning.html")
def game(request):
    return render(
        request,
        "game.html"
    )
def game_world(request):

    return render(
        request,
        "game_world.html"
    )


urlpatterns=[

path("",dashboard),
path(
'game',
game
),
path(
"leaderboard",
leaderboard
),
path(
'creditverse',
game_world
),
path(
"quiz",
quiz
),

path(
"profile",
profile
),

path(
"analytics",
analytics
),
path(
"chatbot/",
include(
"chatbot.urls"
)
),

path(
"learning",
learning
),

path(
"admin/",
admin.site.urls
)

]