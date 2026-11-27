from django import forms
from .models import producto

class FormsProducto(forms.ModelForm):
    nombreProducto = forms.CharField(min_length=2,max_length=100)
    descripciónProducto = forms.CharField(min_length=2,max_length=3)
    
    
    class Meta:
        model = producto
        fields = ['nombreProducto','descripciónProducto','imagenProducto','precioProducto']