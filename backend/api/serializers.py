from rest_framework import serializers
from .models import Locais, Responsaveis, Ambientes, Sensores, Historico

class LocaisSerializers(serializers.ModelSerializer):
    class Meta:
        model = Locais
        fields = '__all__'

class ResponsaveisSerializers(serializers.ModelSerializer):
    class Meta:
        model = Responsaveis
        fields = '__all__'

class AmbientesSerializers(serializers.ModelSerializer):
    id_local = LocaisSerializers(read_only=True)
    id_responsavel = ResponsaveisSerializers(read_only=True)

    class Meta:
        model = Ambientes
        fields = '__all__'

class SensoresSerializer(serializers.ModelSerializer):
    id_ambiente = AmbientesSerializers(read_only=True)

    class Meta:
        model = Sensores
        fields = '__all__'


class HistoricoSerializer(serializers.ModelSerializer):
    id_sensor = SensoresSerializer(read_only=True)

    class Meta:
        model = Historico
        fields = '__all__'
