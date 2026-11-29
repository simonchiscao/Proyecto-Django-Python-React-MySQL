from django import forms
from .models import promociones

class FormsPromocion(forms.ModelForm):
    descripciónPromoción = forms.CharField(min_length=2,max_length=50)
    imagenPromoción = forms.ImageField()
    class Meta:
        model = promociones
        fields = ['descripciónPromoción','imagenPromoción']