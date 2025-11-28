import pandas as pd
from django.core.management.base import BaseCommand
from django.db import transaction
from api.models import *


class Command(BaseCommand):
    def add_arguments(self, parser):
        parser.add_argument("--arquivo", default="population/ambientes.csv")
        parser.add_argument("--truncate", action="store_true")
        parser.add_argument("--update", action="store_true")

    @transaction.atomic
    def handle(self, *a, **o):
        df = pd.read_csv(o["arquivo"], encoding="utf-8-sig")
        df.columns = [c.strip().lower().lstrip("\ufeff") for c in df.columns]

        # TRIM dos campos
        df["descricao"] = df["descricao"].astype(str).str.strip()
        df["local"] = df["local"].astype(int)
        df["responsavel"] = df["responsavel"].astype(int)

        # Truncate
        if o["truncate"]:
            Ambientes.objects.all().delete()
            self.stdout.write(self.style.WARNING("Tabela 'Ambientes' truncada."))

        # --- UPDATE MODE ---
        if o["update"]:
            criados = atualizados = 0

            for r in df.itertuples(index=False):
                try:
                    local_obj = Locais.objects.get(id=r.local)
                except Locais.DoesNotExist:
                    self.stdout.write(self.style.ERROR(f"Local ID {r.local} não existe."))
                    continue

                try:
                    responsavel_obj = Responsaveis.objects.get(id=r.responsavel)
                except Responsaveis.DoesNotExist:
                    responsavel_obj = None

                obj, created = Ambientes.objects.update_or_create(
                    descricao=r.descricao,
                    id_local=local_obj,
                    defaults={
                        "id_responsavel": responsavel_obj,
                    }
                )

                criados += int(created)
                atualizados += (not created)

            self.stdout.write(self.style.SUCCESS(f"Criados: {criados} | Atualizados: {atualizados}"))

        # --- BULK INSERT MODE ---
        else:
            objs = []
            for r in df.itertuples(index=False):
                try:
                    local_obj = Locais.objects.get(id=r.local)
                except Locais.DoesNotExist:
                    self.stdout.write(self.style.ERROR(f"Local ID {r.local} não existe."))
                    continue

                try:
                    responsavel_obj = Responsaveis.objects.get(id=r.responsavel)
                except Responsaveis.DoesNotExist:
                    responsavel_obj = None

                objs.append(Ambientes(
                    id_local=local_obj,
                    descricao=r.descricao,
                    id_responsavel=responsavel_obj
                ))

            Ambientes.objects.bulk_create(objs, ignore_conflicts=True)

            self.stdout.write(self.style.SUCCESS(f"Criados: {len(objs)}"))

    