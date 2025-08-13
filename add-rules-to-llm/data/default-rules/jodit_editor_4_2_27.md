jodit_editor_4_2_27.md

# Configuración del Editor Jodit 4.2.27

Esta regla establece la configuración estándar del editor Jodit (v4.2.27) para este proyecto. Incluye la CDN, el uso del objeto `joditConfig` y el manejo de eventos personalizados.

## Dependencias, Recursos, urls de CDN obligatorios

- Siempre usar la versión `4.2.27` del editor desde **cdnjs**.
- Incluir los siguientes recursos en el orden exacto:
  - CSS principal (`jodit.fat.min.css`)
  - Script principal (`jodit.fat.min.js`)
  - Traducción al español (`jodit.es.min.js` si aplica)
  - Plugin `debug` opcional, solo si se necesita en dev.

## Urls de las CDN obligatorios

Asegúrate de incluir todos los siguientes recursos. El orden y la presencia de atributos de seguridad son obligatorios:

```html
<!-- CSS principal -->
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/jodit/4.2.27/es2021/jodit.fat.min.css"
      integrity="sha512-fF5+q0FeDBwH38Qi9PtCB0RM+mzYx5+cvawlmtrvfmJpLiCp6zdcIUUerNCNmKqqpqLoHWK1Sz1QTDolZ8G0WA=="
      crossorigin="anonymous" referrerpolicy="no-referrer" />

<!-- JS principal -->
<script src="https://cdnjs.cloudflare.com/ajax/libs/jodit/4.2.27/es2021/jodit.fat.min.js"
        integrity="sha512-2tiRLkAA++iGLhJtPDYuwjORqbDYaCPHvd9POOUIQrITRt4mQ0Q2wqBQXanAPPbanENeSVy7kyQEkY7O1FajKw=="
        crossorigin="anonymous" referrerpolicy="no-referrer"></script>

<!-- Recursos adicionales -->
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/jodit/4.2.27/es2021.en/jodit.min.css" />
<script src="https://cdnjs.cloudflare.com/ajax/libs/jodit/4.2.27/es2021.en/jodit.min.js"></script>
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/jodit/4.2.27/es2021/jodit.min.css" />
<script src="https://cdnjs.cloudflare.com/ajax/libs/jodit/4.2.27/es2021/jodit.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/jodit/4.2.27/es2021.en/plugins/debug/debug.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/jodit/4.2.27/es2021/plugins/debug/debug.min.js"></script>

## Instancias y Eventos

- Crear múltiples instancias ejemplos: `#contenido`, `#contenido_publico`, `#contenido_privado`.
- Interceptar `htmx:afterSwap` para respuestas dinámicas y mensajes visuales.

## Configuración de editor JODIT
Para la configuracion, limpieza y pegado botones y controles,
restricciones en pegar html debes de usar los ajustes del snipet de ejemplo.

### Snippet de Ejemplo con su configuracion que debes de usar

```html
    <!-- Configuración e inicialización de Jodit -->
    <script>
        const joditConfig = {
            readonly: false,
            activeButtonsInReadOnly: ['source', 'fullsize', 'print', 'about', 'dots'],
            toolbarButtonSize: 'large',
            theme: 'light',
            language: 'es',
            saveModeInCookie: false,
            spellcheck: true,
            editorCssClass: false,
            triggerChangeEvent: true,
            width: '100%',
            height: 400,
            minHeight: 300,
            minWidth: 500,
            maxHeight: 800,
            allowResizeX: false,
            allowResizeY: false,
            direction: '',
            toolbarSticky: true,
            toolbarButtonSize: 'middle',
            disablePlugins: "powered-by-jodit",
            enter: "P",
            defaultMode: Jodit.MODE_WYSIWYG,
            useSplitMode: false,
            cleanHTML: {
                removeEmptyElements: false,
                fillEmptyParagraph: false,
                removeSpans: false,
                removeStyles: true,
                removeClasses: true,
                removeAttrs: ['id', 'class', 'style'],
                replaceNBSP: true,
                cleanOnPaste: true
            },
            paste: {
                keepAttrs: ['href', 'src', 'name'],
                cleanFromWord: true,
                cleanOnPaste: true,
                removeTags: ['style', 'script'],
                removeAttributes: ['id', 'class', 'style'],
                removeStyles: true,
                processVideo: false,
                autoformat: true,
                beforePaste: function (event) {
                    const pastedHTML = event.clipboardData.getData('text/html');
                    const cleanHTML = this.cleanHTML(pastedHTML);
                    this.selection.insertHTML(cleanHTML);
                    return false;
                }
            },
            events: {
                afterPaste: function (event) {
                    const content = this.getEditorValue();
                    const cleanContent = content.replace(/ class="[^"]*"/g, '')
                        .replace(/ id="[^"]*"/g, '')
                        .replace(/ style="[^"]*"/g, '');
                    this.setEditorValue(cleanContent);
                }
            },
            buttons: [
                'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p', '|',
                'font', 'fontsize', 'brush', 'paragraph', '|',
                'bold', 'italic', 'underline', 'strikethrough', 'align', '|',
                'source', 'eraser', 'copyformat', '|',
                'lineHeight', 'superscript', 'subscript', 'classSpan', 'spellcheck', '|',
                'ul', 'ol', '|',
                'outdent', 'indent', '|',
                'font', 'fontsize', 'brush', '|',
                'file', 'image', 'video', 'link', '|',
                'undo', 'redo', '|',
                'hr', 'fullsize', 'selectall', 'cut', 'copy', 'paste', 'pasteClean',
                'cleanWithBS'
            ],
            controls: {
                cleanWithBS: {
                    icon: 'eraser',
                    tooltip: 'Limpiar HTML con BeautifulSoup',
                    exec: function (editor) {
                        const content = editor.getEditorValue();
                        fetch('/limpiar-html', {
                            method: 'POST',
                            headers: {
                                'Content-Type': 'application/json',
                            },
                            body: JSON.stringify({ html: content }),
                        })
                            .then(response => response.json())
                            .then(data => {
                                editor.setEditorValue(data.html_limpio);
                            })
                            .catch((error) => {
                                console.error('Error:', error);
                            });
                    }
                },
                h1: { tags: ['h1'], tooltip: 'Heading 1', command: 'formatBlock', args: ['h1'], css: { 'font-size': '2em', 'font-weight': 'bold' } },
                h2: { tags: ['h2'], tooltip: 'Heading 2', command: 'formatBlock', args: ['h2'], css: { 'font-size': '1.5em', 'font-weight': 'bold' } },
                h3: { tags: ['h3'], tooltip: 'Heading 3', command: 'formatBlock', args: ['h3'], css: { 'font-size': '1.17em', 'font-weight': 'bold' } },
                h4: { tags: ['h4'], tooltip: 'Heading 4', command: 'formatBlock', args: ['h4'], css: { 'font-size': '1em', 'font-weight': 'bold' } },
                h5: { tags: ['h5'], tooltip: 'Heading 5', command: 'formatBlock', args: ['h5'], css: { 'font-size': '0.83em', 'font-weight': 'bold' } },
                h6: { tags: ['h6'], tooltip: 'Heading 6', command: 'formatBlock', args: ['h6'], css: { 'font-size': '0.67em', 'font-weight': 'bold' } },
                p: { tags: ['p'], tooltip: 'Paragraph', command: 'formatBlock', args: ['p'], css: { 'font-size': '1em' } },
                pasteClean: {
                    icon: 'paste',
                    tooltip: 'Pegar y limpiar',
                    exec: function (editor) {
                        navigator.clipboard.readText().then(text => {
                            const clean = editor.cleanHTML(text);
                            editor.selection.insertHTML(clean);
                        }).catch(err => {
                            console.error('Error al leer el portapapeles:', err);
                        });
                    }
                }
            },
            uploader: {
                insertImageAsBase64URI: true
            },
            allowTagsFromPaste: {
                allowedTags: ['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p', 'strong', 'em', 'bold', 'italic', 'br'],
                deniedTags: ['script', 'div', 'link']
            },
            height: 'auto',
            removeButtons: ['about']
        };

        // Inicializar el editor JODIT solo en el textarea #texto
        Jodit.make('#texto', joditConfig);
    </script>

</script>
```