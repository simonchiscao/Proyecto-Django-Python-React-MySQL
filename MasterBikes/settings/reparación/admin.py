from django.contrib import admin
from .models import reparación

class ProyectoAdmin(admin.ModelAdmin):
    list_display = ['usuario','dia_reparación','hora_reparación','problema_reparación']
admin.site.register(reparación, ProyectoAdmin)