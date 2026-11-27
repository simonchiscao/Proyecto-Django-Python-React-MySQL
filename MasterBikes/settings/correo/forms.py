from django import forms

class formCorreo(forms.Form):
    destinatario = forms.EmailField(label='Destinatario')
    asunto = forms.CharField(max_length=100, label='Asunto')
    mensaje = forms.CharField(widget=forms.Textarea, label='Mensaje')