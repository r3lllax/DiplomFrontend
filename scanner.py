#!/usr/bin/env python3
# -*- coding: utf-8 -*-

import os
import sys

try:
    from docx import Document
    from docx.shared import Pt
except ImportError:
    print("Ошибка: не установлена библиотека python-docx")
    print("pip install python-docx")
    sys.exit(1)

# Папки, которые нужно полностью исключить из сканирования
EXCLUDE_DIRS = {
    'node_modules', '.git', 'dist', 'build',
    '__pycache__', '.idea', '.vscode', 'venv', 'env'
}

def collect_files(root_dir):
    """Рекурсивно собирает файлы .vue, .js, .html, .json, игнорируя EXCLUDE_DIRS"""
    extensions = {'.vue', '.js', '.html', '.json'}
    found_files = []

    for dirpath, dirnames, filenames in os.walk(root_dir):
        # Модифицируем dirnames на месте, чтобы os.walk не заходил в исключённые папки
        dirnames[:] = [d for d in dirnames if d not in EXCLUDE_DIRS]

        for filename in filenames:
            if any(filename.endswith(ext) for ext in extensions):
                full_path = os.path.join(dirpath, filename)
                rel_path = os.path.relpath(full_path, start=root_dir)
                found_files.append((rel_path, full_path))

    return found_files

def add_code_paragraph(doc, text):
    p = doc.add_paragraph()
    run = p.add_run(text)
    run.font.name = 'Courier New'
    run.font.size = Pt(9)
    return p

def create_word_document(files_data, output_path="directory_content.docx"):
    doc = Document()
    doc.add_heading("Содержимое директории", level=1)
    doc.add_paragraph(f"Корень: {os.getcwd()}")
    doc.add_paragraph(f"Найдено файлов: {len(files_data)}")
    doc.add_paragraph(f"Исключены папки: {', '.join(sorted(EXCLUDE_DIRS))}")

    for rel_path, full_path in files_data:
        doc.add_heading(rel_path, level=2)
        try:
            with open(full_path, 'r', encoding='utf-8') as f:
                content = f.read()
        except UnicodeDecodeError:
            try:
                with open(full_path, 'r', encoding='cp1251') as f:
                    content = f.read()
            except Exception as e:
                content = f"// Ошибка кодировки: {e}"
        except Exception as e:
            content = f"// Ошибка чтения: {e}"

        add_code_paragraph(doc, content)
        doc.add_paragraph("―" * 50)

    doc.save(output_path)
    print(f"Готово: {output_path}")

def main():
    root = os.getcwd()
    print(f"Сканируем: {root}")
    files = collect_files(root)
    if not files:
        print("Нет файлов .vue, .js, .html, .json (или все в исключённых папках)")
        doc = Document()
        doc.add_heading("Отчёт", level=1)
        doc.add_paragraph(f"В {root} не найдено подходящих файлов.")
        doc.add_paragraph(f"Исключённые папки: {', '.join(EXCLUDE_DIRS)}")
        doc.save("no_files_found.docx")
        return
    create_word_document(files)

if __name__ == "__main__":
    main()