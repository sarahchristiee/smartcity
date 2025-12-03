import pandas as pd
from django.core.management.base import BaseCommand
from django.db import transaction
from api.models import Sensores, Ambientes


def normalizar_status(valor):
    """Converte valores como True, False, ativo, inativo, 1, 0, etc. para booleano."""
    if valor is None:
        return False

    s = str(valor).strip().lower()

    return s in ["true", "ativo"]


class Command(BaseCommand):
    help = "Popula a tabela de sensores a partir de um arquivo CSV."

    def add_arguments(self, parser):
        parser.add_argument("--arquivo", default="population/sensores.csv")
        parser.add_argument("--truncate", action="store_true")
        parser.add_argument("--update", action="store_true")

    @transaction.atomic
    def handle(self, *args, **options):
        arquivo = options["arquivo"]
        df = pd.read_csv(arquivo, encoding="utf-8-sig")

        # Normalizar nomes das colunas
        df.columns = [c.strip().lower().lstrip("\ufeff") for c in df.columns]

        # Padronizar campos importantes
        df["sensor"] = df["sensor"].astype(str).str.strip()
        df["mac_address"] = df["mac_address"].astype(str).str.strip()
        df["unidade_med"] = df["unidade_medida"].astype(str).str.strip()

        if options["truncate"]:
            Sensores.objects.all().delete()
            self.stdout.write(self.style.WARNING("Tabela de sensores limpa."))

        # UPDATE OR CREATE
        if options["update"]:
            criados = atualizados = 0

            for r in df.itertuples(index=False):
                status_bool = normalizar_status(r.status)

                _, created = Sensores.objects.update_or_create(
                    mac_address=r.mac_address,
                    defaults=dict(
                        sensor=r.sensor,
                        unidade_med=r.unidade_medida,
                        longitude=r.longitude,
                        latitude=r.latitude,
                        status=status_bool,
                        id_ambiente=Ambientes.objects.get(id=r.ambiente),
                    )
                )

                if created:
                    criados += 1
                else:
                    atualizados += 1

            self.stdout.write(self.style.SUCCESS(
                f"Atualização concluída — Criados: {criados} | Atualizados: {atualizados}"
            ))

        # APENAS CREATE
        else:
            objs = []

            for r in df.itertuples(index=False):
                status_bool = normalizar_status(r.status)

                objs.append(Sensores(
                    sensor=r.sensor,
                    mac_address=r.mac_address,
                    unidade_med=r.unidade_medida,
                    longitude=r.longitude,
                    latitude=r.latitude,
                    status=status_bool,
                    id_ambiente=Ambientes.objects.get(id=r.ambiente),
                ))

            Sensores.objects.bulk_create(objs, ignore_conflicts=True)

            self.stdout.write(self.style.SUCCESS(
                f"Importação concluída — Criados: {len(objs)} sensores"
            ))
