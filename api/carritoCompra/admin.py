from django.contrib import admin
from .models import ItemCarrito

class ProyectoAdmin(admin.ModelAdmin):
    list_display = ['usuario','producto_id','nombre','precio','cantidad','seguimiento']
admin.site.register(ItemCarrito, ProyectoAdmin)