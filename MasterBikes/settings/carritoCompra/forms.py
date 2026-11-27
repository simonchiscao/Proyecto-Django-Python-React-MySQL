from django import forms
from .models import ItemCarrito

class PostForm(forms.ModelForm):
    fechaEstadoSeguimiento = forms.DateField(widget=forms.DateInput(attrs={'type':'date'}), required=False)
    class Meta:
        model = ItemCarrito
        fields = ['producto_id', 'nombre','precio','cantidad','usuario','seguimiento','fechaEstadoSeguimiento']

    def __init__(self, *args, **kwargs):
        super(PostForm, self).__init__(*args, **kwargs)
        self.fields['producto_id'].widget.attrs['readonly'] = True
        self.fields['nombre'].widget.attrs['readonly'] = True
        self.fields['cantidad'].widget.attrs['readonly'] = True
        self.fields['precio'].widget.attrs['readonly'] = True
        self.fields['usuario'].disabled = True

        

