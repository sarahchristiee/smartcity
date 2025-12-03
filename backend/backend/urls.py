from django.contrib import admin
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from api.views import *
from rest_framework_simplejwt import views as jwt_views


locais_list = LociasViewSet.as_view({'get': 'list', 'post': 'create'})
locais_detail = LociasViewSet.as_view({'get': 'retrieve', 'put': 'update', 'patch': 'partial_update', 'delete': 'destroy'})


responsaveis_list = ResponsaveisViewSet.as_view({'get': 'list', 'post': 'create'})
responsaveis_detail = ResponsaveisViewSet.as_view({'get': 'retrieve', 'put': 'update', 'patch': 'partial_update', 'delete': 'destroy'})


ambientes_list = AmbientesViewSet.as_view({'get': 'list', 'post': 'create'})
ambientes_detail = AmbientesViewSet.as_view({'get': 'retrieve', 'put': 'update', 'patch': 'partial_update', 'delete': 'destroy'})


sensores_list = SensoresViewSet.as_view({'get': 'list', 'post': 'create'})
sensores_detail = SensoresViewSet.as_view({'get': 'retrieve', 'put': 'update', 'patch': 'partial_update', 'delete': 'destroy'})


historico_list = HistoricoViewSet.as_view({'get': 'list', 'post': 'create'})
historico_detail = HistoricoViewSet.as_view({'get': 'retrieve', 'put': 'update', 'patch': 'partial_update', 'delete': 'destroy'})

urlpatterns = [
    path('api/locais/', locais_list),
    path('api/locais/<int:pk>/', locais_detail),

    path('api/responsaveis/', responsaveis_list),
    path('api/responsaveis/<int:pk>/', responsaveis_detail),

    path('api/ambientes/', ambientes_list),
    path('api/ambientes/<int:pk>/', ambientes_detail),

    path('api/sensores/', sensores_list),
    path('api/sensores/<int:pk>/', sensores_detail),

    path('api/historico/', historico_list),
    path('api/historico/<int:pk>/', historico_detail),
    
    # Aunteticação
    path('protected/', ProtectedView.as_view(), name='protected'),
    path('api/token/', jwt_views.TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('api/token/refresh/', jwt_views.TokenRefreshView.as_view(), name='token_refresh'),
]