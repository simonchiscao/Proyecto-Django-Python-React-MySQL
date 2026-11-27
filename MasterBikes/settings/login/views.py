from django.shortcuts import get_object_or_404, render, redirect
from django.contrib.auth import login, logout, authenticate
from django.shortcuts import render
from django.contrib import messages
from django.contrib.auth.decorators import login_required
from .forms import UserRegisterForm
from carritoCompra.Carrito import Carrito
# Create your views here.


@login_required
def home(request):
    return render(request, 'home/home.html')

def user_login(request):
    if request.method == 'POST':
        username = request.POST.get('usernamee')
        password = request.POST.get('password')
        user = authenticate(request, username=username, password=password)
        if user is not None:
            login(request, user)
            messages.success(request, "Ingresado exitosamente")
            return redirect('home')
        else:
            messages.error(request,"Usuario o contraseña incorrectos")
    return render(request, 'login/login.html')

def register(request):
    if request.method == 'POST':
        form = UserRegisterForm(request.POST)
        if form.is_valid():
            form.save()
            username = form.cleaned_data.get('username')
            messages.success(request, f'Usuario {username} creado con éxito.')
            return redirect("home")
    else:
        form = UserRegisterForm()
    return render(request, 'register/register.html', {'form': form})

def user_logout(request):
    logout(request)
    return redirect('login')

@login_required
def index(request):
    return render(request, 'index/inicio.html')