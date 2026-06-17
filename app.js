/* ADA — Campaña de Estudio · Persistència de Fitxers (Java) */
const CONFIG = {
  examDate: new Date('2026-06-17T09:00:00'),
  storageKey: 'ada_study_progress_v1',
  xpPerCorrect: 15,
  xpPerLevel: 100,
  xpPerBoss: 200,
  weakThreshold: 3,
  examQuestions: 20,
  examMinutes: 30
};

const BADGES = [
  { id: 'first_quiz', icon: '🎯', name: 'Primer acierto', desc: 'Responde correctamente tu primera pregunta' },
  { id: 'level1', icon: '📁', name: 'Explorador File', desc: 'Completa el nivel 1' },
  { id: 'level2', icon: '🌊', name: 'Maestro Streams', desc: 'Completa el nivel 2' },
  { id: 'level3', icon: '🔤', name: 'Encoding UTF-8', desc: 'Completa el nivel 3' },
  { id: 'level4', icon: '🎨', name: 'Decorator', desc: 'Completa el nivel 4' },
  { id: 'level5', icon: '🎲', name: 'Acceso Aleatorio', desc: 'Completa el nivel 5' },
  { id: 'level6', icon: '💾', name: 'Serializador', desc: 'Completa el nivel 6' },
  { id: 'level7', icon: '⚠️', name: 'Cazador Excepciones', desc: 'Completa el nivel 7' },
  { id: 'level8', icon: '🏆', name: 'Campeón ADA', desc: 'Completa todos los niveles' },
  { id: 'streak3', icon: '🔥', name: 'Racha x3', desc: '3 días seguidos estudiando' },
  { id: 'exam_pass', icon: '📝', name: 'Simulacro Aprobado', desc: 'Saca 5 o más en un simulacro' },
  { id: 'boss', icon: '👹', name: 'Jefe Derrotado', desc: 'Vence al jefe final' }
];

const LEVELS = [
  {
    id: 1,
    title: 'Clase File y MiniTerminal',
    desc: 'Rutas, métodos File y comandos de terminal',
    summary: 'La clase File representa una RUTA, no el contenido. Es independiente del SO gracias a File.separator.',
    concepts: [
      'File no lee/escribe contenido — solo gestiona rutas y metadatos',
      'Constructores: File(String ruta), File(String dir, String nombre), File(File dir, String nombre)',
      'exists(), isFile(), isDirectory(), length(), lastModified()',
      'list() devuelve String[], listFiles() devuelve File[]',
      'mkdir() crea directorio, delete() borra, renameTo() renombra/mueve',
      'File.separator para rutas multiplataforma (\\ en Windows, / en Unix)',
      'MiniTerminal: pwd, cd, ls, ll, mkdir, rm, mv, help, exit',
      'MiniFileManager usa currentPath con user.dir al iniciar'
    ],
    examples: [
      'File f = new File("."); String[] items = f.list();',
      'changeDir("..") sube un directorio; rm debe borrar carpetas recursivamente',
      'String ruta = "docs" + File.separator + "apuntes.txt";'
    ],
    errors: [
      'Confundir File con lectura de contenido del archivo',
      'Hardcodear \\ o / en lugar de File.separator',
      'Olvidar que list() puede devolver null si no es directorio',
      'No lanzar FileNotFoundException cuando cd/rm/mv fallan'
    ]
  },
  {
    id: 2,
    title: 'Streams — Bytes',
    desc: 'InputStream, OutputStream, buffer y primitivos',
    summary: 'Los streams de bytes trabajan con datos binarios (imágenes, .exe, .dat). La unidad es el byte (8 bits).',
    concepts: [
      'InputStream / OutputStream → datos binarios',
      'FileInputStream.read() retorna -1 al final del archivo',
      'BufferedInputStream mejora rendimiento con buffer interno',
      'DataInputStream/DataOutputStream para primitivos (readInt, writeUTF...)',
      'El ORDEN de lectura debe coincidir con el de escritura',
      'FileOutputStream(path, true) para modo append',
      'read(byte[] b) es más eficiente que read() byte a byte'
    ],
    examples: [
      'try (FileInputStream fis = new FileInputStream("logo.png")) { int b; while ((b=fis.read())!=-1) }',
      'DataOutputStream: writeInt(2); writeLong(1L); writeUTF("Anna"); writeDouble(9.5);',
      'BufferedInputStream bis = new BufferedInputStream(new FileInputStream("video.mp4"));'
    ],
    errors: [
      'Usar FileInputStream para texto con acentos sin encoding',
      'Leer con DataInputStream en orden distinto al de escritura',
      'No cerrar streams (usar try-with-resources)',
      'Confundir available() con el tamaño total del archivo'
    ]
  },
  {
    id: 3,
    title: 'Streams — Caracteres y Encoding',
    desc: 'Reader, Writer, UTF-8 y streams estándar',
    summary: 'Los streams de caracteres manejan texto Unicode. SIEMPRE especifica UTF-8 con InputStreamReader/OutputStreamWriter.',
    concepts: [
      'Reader / Writer → texto Unicode (16 bits)',
      'FileReader/FileWriter usan charset del SO → problemas con acentos',
      'Mejor práctica: new InputStreamReader(new FileInputStream(f), StandardCharsets.UTF_8)',
      'BufferedReader.readLine() lee línea completa (sin el salto)',
      'BufferedWriter.newLine() es portable (mejor que \\n)',
      'PrintWriter: print, println, printf, checkError()',
      'System.in (InputStream), System.out/err (PrintStream)',
      'flush() solo en escritura; close() ya hace flush'
    ],
    examples: [
      'BufferedReader br = new BufferedReader(new InputStreamReader(new FileInputStream("in.txt"), "UTF-8"));',
      'PrintWriter pw = new PrintWriter(new BufferedWriter(new FileWriter("informe.txt")));',
      'Copiar líneas: while ((linea = br.readLine()) != null) { bw.write(linea); bw.newLine(); }'
    ],
    errors: [
      'Usar FileReader para archivos con acentos/UTF-8',
      'Olvidar especificar encoding en texto',
      'No usar newLine() y escribir \\n directamente',
      'Hacer flush en streams de solo lectura'
    ]
  },
  {
    id: 4,
    title: 'Decorator y try-with-resources',
    desc: 'Patrón Decorator, capas de streams y buenas prácticas',
    summary: 'Los streams Java usan el patrón Decorator: envuelves capas. Cierras solo la capa externa (cierre en cascada).',
    concepts: [
      'Decorator: cada stream envuelve otro añadiendo funcionalidad',
      'Orden lectura binaria: FileInputStream → BufferedInputStream → DataInputStream',
      'Orden lectura texto: FileInputStream → InputStreamReader(UTF-8) → BufferedReader',
      'Orden escritura texto: FileOutputStream → OutputStreamWriter(UTF-8) → BufferedWriter → PrintWriter',
      'try-with-resources cierra en orden INVERSO automáticamente',
      'catch es opcional en try-with-resources; puedes usar throws',
      'Excepciones: FileNotFoundException, EOFException, IOException',
      'Evitar dos buffers seguidos en la misma dirección'
    ],
    examples: [
      'try (FileInputStream fis = new FileInputStream("f.bin"); BufferedInputStream bis = new BufferedInputStream(fis); DataInputStream dis = new DataInputStream(bis)) { int x = dis.readInt(); }',
      'void exportaCSV() throws IOException { try (BufferedWriter bw = ...) { ... } }'
    ],
    errors: [
      'Cerrar cada capa manualmente en lugar de solo la externa',
      'Poner BufferedInputStream + BufferedReader a la vez',
      'Mezclar DataStream después de un Reader (bytes vs caracteres)',
      'No gestionar IOException (checked) con try/catch o throws'
    ]
  },
  {
    id: 5,
    title: 'RandomAccessFile',
    desc: 'Acceso aleatorio, seek y modos r/rw',
    summary: 'RandomAccessFile permite leer/escribir en cualquier posición del archivo sin leerlo secuencialmente.',
    concepts: [
      'Acceso secuencial: de principio a fin | Aleatorio: saltar a cualquier posición',
      'Modos: "r" (solo lectura), "rw" (lectura y escritura)',
      'seek(long pos) mueve el puntero a una posición en bytes',
      'getFilePointer() devuelve posición actual del puntero',
      'readInt/writeInt, readDouble/writeDouble, readUTF/writeUTF',
      'length() tamaño del archivo, setLength() cambia tamaño',
      'EOFException indica fin de archivo al leer más allá',
      'Útil para bases de datos y registros de tamaño fijo'
    ],
    examples: [
      'RandomAccessFile raf = new RandomAccessFile("dades.bin", "rw");',
      'raf.seek(4); int valor = raf.readInt(); // lee el 2º int (posición 4)',
      'raf.seek(raf.getFilePointer() - 1); raf.writeByte(...); // retroceder y sobrescribir'
    ],
    errors: [
      'Confundir seek con skip de InputStream',
      'Abrir en modo "r" e intentar escribir',
      'No gestionar EOFException al leer hasta el final',
      'Olvidar close() (RandomAccessFile NO usa try-with-resources en exámenes básicos)'
    ]
  },
  {
    id: 6,
    title: 'Serialización Java',
    desc: 'Serializable, transient, static y ObjectStreams',
    summary: 'Serializar convierte un objeto en bytes. La clase debe implementar Serializable. transient y static NO se serializan.',
    concepts: [
      'Serializable es interfaz marcador (sin métodos)',
      'ObjectOutputStream.writeObject(obj) para serializar',
      'ObjectInputStream.readObject() para deserializar → ClassNotFoundException',
      'transient: no se serializa, al deserializar toma valor por defecto (0, null)',
      'static: no se serializa, mantiene valor actual de la clase',
      'NO se llama al constructor al deserializar',
      'NotSerializableException si un campo no es serializable',
      'Solo miembros no estáticos se guardan (excepto transient)'
    ],
    examples: [
      'class Usuari implements Serializable { private String nom; private transient String password; }',
      'try (ObjectOutputStream oos = new ObjectOutputStream(new FileOutputStream("u.dat"))) { oos.writeObject(usuari); }',
      'Usuari u = (Usuari) ois.readObject(); // password será null'
    ],
    errors: [
      'Pensar que transient se guarda con valor original',
      'Pensar que static se restaura al valor serializado',
      'Olvidar implements Serializable en la clase',
      'No castear el resultado de readObject()'
    ]
  },
  {
    id: 7,
    title: 'Excepciones',
    desc: 'Checked/unchecked, throw, throws y Scanner',
    summary: 'Checked (IOException) obligan try/catch o throws. Unchecked (RuntimeException) no. throw lanza, throws anuncia.',
    concepts: [
      'Checked: IOException, FileNotFoundException → compilador obliga gestionar',
      'Unchecked: NullPointerException, ArithmeticException, InputMismatchException',
      'throw new IllegalArgumentException("msg") lanza inmediatamente',
      'throws IOException en firma propaga al llamador',
      'InputMismatchException con Scanner → limpiar buffer con nextLine()',
      'Orden catch: específico → general',
      'finally se ejecuta siempre',
      'try-with-resources implementa AutoCloseable'
    ],
    examples: [
      'static void leer(String ruta) throws IOException { try (BufferedReader br = ...) { ... } }',
      'catch (InputMismatchException e) { in.nextLine(); }',
      'if (b == 0) throw new IllegalArgumentException("Divisor cero");'
    ],
    errors: [
      'No limpiar buffer de Scanner tras InputMismatchException',
      'Poner catch(Exception) antes de catch específico',
      'Confundir throw (acción) con throws (declaración)',
      'No propagar checked exceptions con throws'
    ]
  },
  {
    id: 8,
    title: 'Regex, HTML y Jackson',
    desc: 'Pattern/Matcher, ficheros HTML y JSON/XML con Jackson',
    summary: 'Regex con Pattern/Matcher. HTML es texto plano. Jackson usa ObjectMapper (JSON) y XmlMapper (XML) con POJOs.',
    concepts: [
      'Pattern.compile(regex) → Matcher con find(), matches(), group()',
      '^ y $ para coincidencia exacta de toda la cadena',
      'Metacaracteres: \\d dígito, \\w alfanumérico, + * ? {n,m}',
      'matcher.replaceAll("****") sustituye todas las coincidencias',
      'HTML: leer con BufferedReader, escribir con PrintWriter/BufferedWriter + UTF-8',
      'Jackson JSON: ObjectMapper → writeValueAsString / readValue(json, Clase.class)',
      'Jackson XML: XmlMapper + anotaciones @JacksonXmlRootElement, @JacksonXmlProperty',
      'POJO: constructor vacío + getters/setters obligatorios para Jackson',
      '@JsonIgnore, @JsonProperty, JavaTimeModule para fechas'
    ],
    examples: [
      'Pattern p = Pattern.compile("\\\\d{3}-\\\\d{3}-\\\\d{3}"); Matcher m = p.matcher(text); while(m.find()) m.group();',
      'ObjectMapper om = new ObjectMapper().enable(SerializationFeature.INDENT_OUTPUT);',
      '@JacksonXmlProperty(isAttribute=true) String tipus; // atributo XML'
    ],
    errors: [
      'Usar matches() cuando solo quieres buscar una parte (usar find())',
      'POJO sin constructor vacío → Jackson falla',
      'Confundir ObjectMapper con XmlMapper',
      'Olvidar @JacksonXmlElementWrapper para listas en XML'
    ]
  }
];

const QUESTIONS = [
  // NIVEL 1 - File
  { id: 'f01', level: 1, topic: 'File', type: 'test', q: '¿Qué representa la clase File en Java?', options: ['El contenido del archivo', 'Una ruta a archivo o directorio', 'Un stream de bytes', 'Un objeto serializable'], answer: 1, explain: 'File representa una RUTA, no el contenido. Para leer/escribir usas Streams.' },
  { id: 'f02', level: 1, topic: 'File', type: 'test', q: '¿Qué método devuelve el separador de directorios del SO?', options: ['File.pathSeparator', 'File.separator', 'System.separator', 'Path.DELIMITER'], answer: 1, explain: 'File.separator devuelve \\ en Windows y / en Unix/Linux.' },
  { id: 'f03', level: 1, topic: 'File', type: 'tf', q: 'El método list() de File devuelve un array de objetos File.', answer: false, explain: 'list() devuelve String[]. listFiles() devuelve File[].' },
  { id: 'f04', level: 1, topic: 'MiniTerminal', type: 'test', q: 'En MiniTerminal, ¿qué comando muestra la ruta absoluta actual?', options: ['ls', 'cd', 'pwd', 'll'], answer: 2, explain: 'pwd (print working directory) muestra la carpeta actual.' },
  { id: 'f05', level: 1, topic: 'MiniTerminal', type: 'fill', q: 'Para subir un directorio en MiniTerminal se usa: cd ___', answer: '..', explain: 'cd .. sube al directorio padre, como en terminales reales.' },
  { id: 'f06', level: 1, topic: 'File', type: 'test', q: '¿Cuál NO es un constructor válido de File?', options: ['File(String path)', 'File(String dir, String name)', 'File(InputStream is)', 'File(File parent, String child)'], answer: 2, explain: 'File no tiene constructor con InputStream. Solo rutas.' },
  { id: 'f07', level: 1, topic: 'MiniTerminal', type: 'order', q: 'Ordena los pasos para implementar MiniFileManager:', items: ['Inicializar currentPath con user.dir', 'Crear clase MiniTerminal con main', 'Implementar métodos (cd, ls, rm...)', 'Conectar comandos con switch'], answer: [0, 2, 1, 3], explain: 'Primero la lógica (Manager), luego la terminal que la usa.' },
  { id: 'f08', level: 1, topic: 'File', type: 'error', q: '¿Qué error tiene este código para rutas multiplataforma?', code: 'String ruta = "C:\\\\usuari\\\\docs\\\\fitxer.txt";', options: ['Debería usar File.path', 'Debería usar File.separator en lugar de \\\\ fijo', 'Debería usar RandomAccessFile', 'No hay error'], answer: 1, explain: 'Las rutas fijas con \\\\ fallan en Linux/Mac. Usa File.separator.' },

  // NIVEL 2 - Bytes
  { id: 'b01', level: 2, topic: 'Streams', type: 'test', q: '¿Qué retorna read() de FileInputStream al llegar al final?', options: ['0', '-1', 'null', 'EOFException'], answer: 1, explain: 'read() retorna -1 al final. EOFException es con DataInputStream.' },
  { id: 'b02', level: 2, topic: 'Streams', type: 'test', q: '¿Para qué sirve BufferedInputStream?', options: ['Convertir bytes a caracteres', 'Mejorar rendimiento con buffer interno', 'Leer primitivos', 'Escribir en modo append'], answer: 1, explain: 'Buffered* reduce accesos al disco agrupando lecturas/escrituras.' },
  { id: 'b03', level: 2, topic: 'DataStream', type: 'tf', q: 'readUTF() de DataInputStream puede leer cualquier String escrito con writeChars().', answer: false, explain: 'readUTF() solo funciona con writeUTF() (Modified UTF-8).' },
  { id: 'b04', level: 2, topic: 'Streams', type: 'match', q: 'Relaciona clase con función:', pairs: [['FileInputStream', 'Lectura binaria directa'], ['DataOutputStream', 'Escribir primitivos'], ['BufferedOutputStream', 'Buffer de escritura'], ['FileOutputStream(path,true)', 'Modo append']], explain: 'Cada clase tiene un rol específico en la cadena de streams.' },
  { id: 'b05', level: 2, topic: 'DataStream', type: 'test', q: 'Si escribes writeInt(5), writeUTF("hola"), ¿en qué orden debes leer?', options: ['readUTF() luego readInt()', 'readInt() luego readUTF()', 'Da igual', 'Solo readInt()'], answer: 1, explain: 'El orden de lectura DEBE coincidir exactamente con el de escritura.' },
  { id: 'b06', level: 2, topic: 'Streams', type: 'fill', q: 'La clase base de todos los streams de bytes de entrada es ___', answer: 'InputStream', explain: 'InputStream/OutputStream para bytes, Reader/Writer para caracteres.' },

  // NIVEL 3 - Caracteres
  { id: 'c01', level: 3, topic: 'Encoding', type: 'test', q: '¿Por qué evitar FileReader para archivos con acentos?', options: ['Es más lento', 'Usa el charset del SO y puede fallar', 'No tiene readLine()', 'Solo lee binario'], answer: 1, explain: 'FileReader usa charset por defecto del sistema. Mejor InputStreamReader con UTF-8.' },
  { id: 'c02', level: 3, topic: 'Encoding', type: 'test', q: '¿Cuál es la mejor práctica para leer texto UTF-8?', options: ['new FileReader("f.txt")', 'new Scanner("f.txt")', 'new BufferedReader(new InputStreamReader(new FileInputStream("f.txt"), "UTF-8"))', 'new DataInputStream(new FileInputStream("f.txt"))'], answer: 2, explain: 'InputStreamReader con encoding explícito garantiza caracteres correctos.' },
  { id: 'c03', level: 3, topic: 'Writer', type: 'tf', q: 'BufferedWriter.newLine() escribe un salto de línea portable según el SO.', answer: true, explain: 'newLine() es preferible a escribir \\n directamente.' },
  { id: 'c04', level: 3, topic: 'PrintWriter', type: 'test', q: '¿Qué método de PrintWriter comprueba si hubo error de escritura?', options: ['hasError()', 'checkError()', 'getError()', 'isReady()'], answer: 1, explain: 'PrintWriter no lanza checked exceptions; usa checkError().' },
  { id: 'c05', level: 3, topic: 'Streams', type: 'match', q: 'Relaciona stream estándar con tipo:', pairs: [['System.in', 'InputStream (entrada consola)'], ['System.out', 'PrintStream (salida)'], ['System.err', 'PrintStream (errores)'], ['BufferedReader', 'Lectura por líneas']], explain: 'System.in es bytes; se envuelve con InputStreamReader para texto.' },
  { id: 'c06', level: 3, topic: 'Writer', type: 'fill', q: 'Para forzar escritura del buffer al disco se usa el método ___', answer: 'flush', explain: 'flush() vacía el buffer. close() también hace flush automáticamente.' },

  // NIVEL 4 - Decorator
  { id: 'd01', level: 4, topic: 'Decorator', type: 'test', q: '¿Qué patrón de diseño usan los Streams de Java?', options: ['Singleton', 'Factory', 'Decorator', 'Observer'], answer: 2, explain: 'Cada stream envuelve otro añadiendo funcionalidad (Decorator).' },
  { id: 'd02', level: 4, topic: 'Decorator', type: 'order', q: 'Ordena las capas para lectura de texto UTF-8 (de dentro a fuera):', items: ['BufferedReader', 'FileInputStream', 'InputStreamReader (UTF-8)'], answer: [1, 2, 0], explain: 'FileInputStream → InputStreamReader → BufferedReader.' },
  { id: 'd03', level: 4, topic: 'try-with-resources', type: 'tf', q: 'En try-with-resources, los recursos se cierran en orden inverso al de declaración.', answer: true, explain: 'El último declarado se cierra primero (cierre en cascada).' },
  { id: 'd04', level: 4, topic: 'Excepciones IO', type: 'test', q: '¿Cuál es una excepción CHECKED de E/S?', options: ['NullPointerException', 'ArithmeticException', 'IOException', 'InputMismatchException'], answer: 2, explain: 'IOException es checked: obliga try/catch o throws.' },
  { id: 'd05', level: 4, topic: 'Decorator', type: 'error', q: '¿Qué problema tiene esta combinación?', code: 'BufferedReader br = new BufferedReader(\n  new BufferedInputStream(\n    new FileInputStream("f.txt")));', options: ['Falta UTF-8', 'BufferedInputStream no es Reader — tipos incompatibles', 'Falta close()', 'No hay error'], answer: 1, explain: 'No puedes mezclar bytes (InputStream) con caracteres (Reader) sin InputStreamReader.' },
  { id: 'd06', level: 4, topic: 'try-with-resources', type: 'test', q: '¿Es obligatorio el catch en try-with-resources?', options: ['Sí, siempre', 'No, puedes propagar con throws', 'Solo con archivos', 'Solo con DataStream'], answer: 1, explain: 'El catch es opcional; puedes declarar throws en el método.' },

  // NIVEL 5 - RandomAccessFile
  { id: 'r01', level: 5, topic: 'RAF', type: 'test', q: '¿Qué modos acepta RandomAccessFile?', options: ['"r" y "w"', '"r" y "rw"', '"read" y "write"', '"r", "w" y "a"'], answer: 1, explain: 'Solo "r" (lectura) y "rw" (lectura+escritura).' },
  { id: 'r02', level: 5, topic: 'RAF', type: 'test', q: '¿Qué hace seek(0) después de escribir datos?', options: ['Borra el archivo', 'Mueve el puntero al inicio', 'Cierra el archivo', 'Amplía el archivo'], answer: 1, explain: 'seek(pos) posiciona el puntero a byte "pos" desde el inicio.' },
  { id: 'r03', level: 5, topic: 'RAF', type: 'tf', q: 'El acceso aleatorio requiere leer todo el archivo desde el principio.', answer: false, explain: 'La ventaja del acceso aleatorio es SALTAR a cualquier posición.' },
  { id: 'r04', level: 5, topic: 'RAF', type: 'fill', q: 'Si escribes 3 enteros (writeInt), el tercero está en la posición byte ___', answer: '8', explain: 'Cada int ocupa 4 bytes: pos 0, 4 y 8.' },
  { id: 'r05', level: 5, topic: 'RAF', type: 'test', q: '¿Qué excepción indica fin de archivo en RandomAccessFile?', options: ['FileNotFoundException', 'EOFException', 'EndOfFileError', 'IOException solamente'], answer: 1, explain: 'EOFException se lanza al intentar leer más allá del final.' },
  { id: 'r06', level: 5, topic: 'RAF', type: 'test', q: '¿Qué devuelve getFilePointer()?', options: ['El tamaño del archivo', 'La posición actual del puntero en bytes', 'El número de registros', 'El modo de apertura'], answer: 1, explain: 'getFilePointer() retorna la posición actual de lectura/escritura.' },

  // NIVEL 6 - Serialización
  { id: 's01', level: 6, topic: 'Serialización', type: 'test', q: '¿Qué interfaz debe implementar una clase para serializarse?', options: ['Serializable', 'Deserializable', 'Cloneable', 'Comparable'], answer: 0, explain: 'Serializable es interfaz marcador sin métodos.' },
  { id: 's02', level: 6, topic: 'Serialización', type: 'test', q: '¿Qué pasa con un campo transient al deserializar?', options: ['Mantiene su valor', 'Toma el valor por defecto (null, 0...)', 'Lanza excepción', 'Se elimina la clase'], answer: 1, explain: 'transient NO se serializa. Al deserializar: null para objetos, 0 para int.' },
  { id: 's03', level: 6, topic: 'Serialización', type: 'tf', q: 'Los campos static se guardan con su valor durante la serialización.', answer: false, explain: 'static NO se serializa. Mantiene el valor actual de la clase.' },
  { id: 's04', level: 6, topic: 'Serialización', type: 'test', q: '¿Se llama al constructor al deserializar un objeto?', options: ['Sí, siempre', 'No, nunca', 'Solo si tiene transient', 'Solo el constructor por defecto'], answer: 1, explain: 'La deserialización crea el objeto sin invocar constructores.' },
  { id: 's05', level: 6, topic: 'Serialización', type: 'match', q: 'Relaciona clase/método con acción:', pairs: [['ObjectOutputStream', 'Serializar con writeObject()'], ['ObjectInputStream', 'Deserializar con readObject()'], ['transient', 'Excluir campo de serialización'], ['NotSerializableException', 'Objeto no implementa Serializable']], explain: 'Flujo: writeObject → bytes → readObject → objeto reconstruido.' },
  { id: 's06', level: 6, topic: 'Serialización', type: 'error', q: 'Tras deserializar, ¿qué valor tendrá SSN si era transient int SSN=11122333?', options: ['11122333', '0', 'null', 'Error de compilación'], answer: 1, explain: 'transient int se reinicia a 0 tras deserialización.' },

  // NIVEL 7 - Excepciones
  { id: 'e01', level: 7, topic: 'Excepciones', type: 'test', q: '¿Cuál es la diferencia entre throw y throws?', options: ['Son sinónimos', 'throw lanza, throws declara en la firma', 'throws lanza, throw declara', 'throw es checked, throws es unchecked'], answer: 1, explain: 'throw = acción inmediata. throws = anuncio en la firma del método.' },
  { id: 'e02', level: 7, topic: 'Excepciones', type: 'test', q: 'Tras InputMismatchException con Scanner, ¿qué debes hacer?', options: ['Cerrar el Scanner', 'Llamar nextLine() para limpiar el buffer', 'Llamar nextInt() otra vez', 'Nada'], answer: 1, explain: 'El token inválido queda en el buffer. nextLine() lo limpia.' },
  { id: 'e03', level: 7, topic: 'Excepciones', type: 'tf', q: 'Las excepciones checked deben gestionarse con try/catch o declararse con throws.', answer: true, explain: 'El compilador obliga a gestionar checked exceptions.' },
  { id: 'e04', level: 7, topic: 'Excepciones', type: 'test', q: '¿Qué excepción lanza Integer.parseInt("hola")?', options: ['InputMismatchException', 'NumberFormatException', 'ArithmeticException', 'IOException'], answer: 1, explain: 'NumberFormatException es hija de IllegalArgumentException (unchecked).' },
  { id: 'e05', level: 7, topic: 'Excepciones', type: 'order', q: 'Ordena los catch de más específico a más general:', items: ['catch (Exception e)', 'catch (FileNotFoundException e)', 'catch (IOException e)'], answer: [1, 2, 0], explain: 'FileNotFoundException → IOException → Exception.' },
  { id: 'e06', level: 7, topic: 'Excepciones', type: 'fill', q: 'Para repetir la misma posición de un array tras error de entrada se usa i___', answer: '--', explain: 'El patrón i-- en el catch repite la iteración actual.' },

  // NIVEL 8 - Regex, HTML, Jackson
  { id: 'j01', level: 8, topic: 'Regex', type: 'test', q: '¿Qué hace Pattern.matches() vs Matcher.find()?', options: ['Son iguales', 'matches() exige coincidencia total, find() busca parcial', 'find() exige total, matches() busca parcial', 'matches() solo funciona con números'], answer: 1, explain: 'matches() = toda la cadena. find() = siguiente coincidencia parcial.' },
  { id: 'j02', level: 8, topic: 'Regex', type: 'fill', q: 'El metacarácter que representa "un dígito" es ___', answer: '\\d', explain: '\\d = dígito 0-9. \\D = no dígito. \\w = alfanumérico.' },
  { id: 'j03', level: 8, topic: 'Jackson', type: 'test', q: '¿Qué clase usa Jackson para JSON?', options: ['XmlMapper', 'ObjectMapper', 'JsonMapper', 'DataMapper'], answer: 1, explain: 'ObjectMapper para JSON, XmlMapper para XML.' },
  { id: 'j04', level: 8, topic: 'Jackson', type: 'test', q: '¿Qué necesita un POJO para que Jackson funcione?', options: ['Implementar Serializable', 'Constructor vacío y getters/setters', 'Extender ObjectMapper', 'Anotación @POJO'], answer: 1, explain: 'Constructor por defecto + getters/setters públicos.' },
  { id: 'j05', level: 8, topic: 'Jackson', type: 'match', q: 'Relaciona anotación con función:', pairs: [['@JsonIgnore', 'Ocultar campo en JSON'], ['@JacksonXmlProperty(isAttribute=true)', 'Mapear como atributo XML'], ['@JacksonXmlElementWrapper', 'Envolver listas en XML'], ['JavaTimeModule', 'Soporte para LocalDate/LocalDateTime']], explain: 'Anotaciones controlan cómo se serializa/deserializa.' },
  { id: 'j06', level: 8, topic: 'HTML', type: 'tf', q: 'Un archivo HTML se lee en Java como texto con Reader/Writer.', answer: true, explain: 'HTML es texto plano. Usa BufferedReader o similar con UTF-8.' },
  { id: 'j07', level: 8, topic: 'Jackson', type: 'test', q: '¿Cómo serializas un objeto a String JSON?', options: ['mapper.readValue(obj)', 'mapper.writeValueAsString(obj)', 'mapper.toJSON(obj)', 'mapper.serialize(obj)'], answer: 1, explain: 'writeValueAsString para String, writeValue para File/Stream.' },
  { id: 'j08', level: 8, topic: 'Regex', type: 'test', q: '¿Qué significa ^\\d{3}$?', options: ['3 dígitos en cualquier parte', 'Exactamente 3 dígitos en toda la cadena', 'De 0 a 3 dígitos', '3 o más dígitos'], answer: 1, explain: '^ y $ anclan inicio y fin → coincidencia exacta.' },
  { id: 'j09', level: 8, topic: 'Jackson', type: 'error', q: '¿Por qué falla Jackson al deserializar este POJO?', code: 'public class Producte {\n  public Producte(String nom) { this.nom = nom; }\n  private String nom;\n}', options: ['Falta Serializable', 'Falta constructor vacío', 'Falta @JsonProperty', 'Falta import java.io'], answer: 1, explain: 'Jackson necesita constructor sin argumentos para crear el objeto.' },
  { id: 'j10', level: 8, topic: 'Regex', type: 'test', q: '¿Qué hace matcher.replaceAll("****")?', options: ['Añade asteriscos al final', 'Sustituye TODAS las coincidencias por ****', 'Cuenta coincidencias', 'Divide la cadena'], answer: 1, explain: 'replaceAll sustituye cada match del patrón en toda la cadena.' }
];


const PRACTICES = [
  {
    title: 'Serializar alumnos en alumnos.dat',
    level: 'Base',
    goal: 'Crear una clase Alumno Serializable y guardar/leer una lista con ObjectOutputStream/ObjectInputStream.',
    tasks: [
      'Define Alumno con nombre, edad, nota y un campo transient passwordCampus.',
      'Escribe 3 alumnos en alumnos.dat usando try-with-resources.',
      'Lee el fichero y comprueba que passwordCampus vuelve como null.'
    ],
    hints: ['implements Serializable', 'writeObject(lista)', 'readObject() requiere casting y puede lanzar ClassNotFoundException'],
    check: 'Si imprimes los alumnos deserializados, aparecen nombre/edad/nota pero no la contraseña.'
  },
  {
    title: 'RandomAccessFile: poner números en una posición X',
    level: 'Clave de examen',
    goal: 'Guardar 10 int en numeros.dat y sustituir el número de la posición lógica indicada.',
    tasks: [
      'Crea numeros.dat con 10 enteros usando writeInt.',
      'Pide una posición 0..9 y un nuevo valor.',
      'Calcula byteOffset = posicion * Integer.BYTES; haz seek(byteOffset); writeInt(valor).',
      'Vuelve a leer el fichero completo y muestra la lista final.'
    ],
    hints: ['Un int ocupa 4 bytes', 'La posición 0 empieza en byte 0; la 3 empieza en byte 12', 'Abre en modo "rw"'],
    check: 'Cambiar posición 4 a 99 modifica solo el quinto número.'
  },
  {
    title: 'Buffered streams para copiar un .dat',
    level: 'Rendimiento',
    goal: 'Copiar cualquier .dat binario con buffer externo y BufferedInputStream/BufferedOutputStream.',
    tasks: [
      'Abre origen.dat con BufferedInputStream y copia.dat con BufferedOutputStream.',
      'Usa byte[] buffer = new byte[4096].',
      'Bucle: while ((n = bis.read(buffer)) != -1) bos.write(buffer, 0, n).',
      'Comprueba que length() de origen y copia coincide.'
    ],
    hints: ['No uses Reader/Writer para binario', 'close() hace flush; aun así puedes llamar flush() al final'],
    check: 'La copia pesa lo mismo y se puede leer con el mismo programa que el original.'
  },
  {
    title: 'JSON de apoyo a Java con Jackson',
    level: 'POJO + mapper',
    goal: 'Convertir objetos Java a JSON y leerlos de vuelta con ObjectMapper.',
    tasks: [
      'Crea Producto con constructor vacío, getters y setters.',
      'Usa @JsonProperty("precio_final") para cambiar el nombre de una propiedad.',
      'Usa @JsonIgnore en un campo interno.',
      'Serializa con writeValue(new File("productos.json"), lista) y deserializa con readValue.'
    ],
    hints: ['ObjectMapper es para JSON', 'Para listas: new TypeReference<List<Producto>>() {}', 'Sin constructor vacío suele fallar'],
    check: 'El JSON contiene precio_final y no contiene el campo marcado con @JsonIgnore.'
  },
  {
    title: 'XML con propiedades/anotaciones de Jackson',
    level: 'JSON/XML',
    goal: 'Mapear un objeto a XML con raíz, atributos y elementos usando XmlMapper.',
    tasks: [
      'Anota la clase Biblioteca con @JacksonXmlRootElement(localName="biblioteca").',
      'Marca un campo id como atributo con @JacksonXmlProperty(isAttribute=true).',
      'Controla una lista de libros con @JacksonXmlElementWrapper(localName="libros") y @JacksonXmlProperty(localName="libro").',
      'Serializa y lee biblioteca.xml con XmlMapper.'
    ],
    hints: ['XmlMapper es del módulo jackson-dataformat-xml', 'Atributo: <biblioteca id="1">', 'Wrapper evita XML plano difícil de leer'],
    check: 'El XML tiene una etiqueta raíz biblioteca, un atributo id y varios nodos libro.'
  },
  {
    title: 'Leer regex: ¿qué valida?',
    level: 'Razonamiento',
    goal: 'Dado un patrón, explicar ejemplos válidos/no válidos sin ejecutar código.',
    tasks: [
      'Analiza ^[A-Z]{2}-\\d{3}$: escribe 3 cadenas válidas y 3 inválidas.',
      'Analiza \\b[a-zA-Z]{4,}\\b: indica qué palabras encontraría dentro de una frase.',
      'Explica cuándo usar matches() y cuándo find().'
    ],
    hints: ['^ y $ obligan cadena completa', '\\d es dígito', '\\b es límite de palabra', '{2} exacto; {4,} mínimo 4'],
    check: 'AB-123 valida; A-123, AB-12 y ab-123 no validan el primer regex.'
  },
  {
    title: 'Regex para censurar palabrotas',
    level: 'Aplicado',
    goal: 'Usar Pattern/Matcher para encontrar palabras prohibidas y cambiarlas por asteriscos.',
    tasks: [
      'Construye un patrón con alternativas: (?i)\\b(tonto|feo|malo)\\b.',
      'Usa matcher.replaceAll(m -> "*".repeat(m.group().length())) en Java 9+ o replaceAll("****") si basta tamaño fijo.',
      'Comprueba que no censura partes de palabras gracias a \\b.',
      'Añade una versión que cuente cuántas coincidencias había con while (matcher.find()).'
    ],
    hints: ['(?i) ignora mayúsculas/minúsculas', 'Pattern.quote ayuda si una palabra prohibida tiene símbolos', 'Matcher.quoteReplacement evita problemas con $ y \\ en reemplazos'],
    check: '"Eres tonto" queda censurado, pero "atontado" no se toca si usas límites de palabra.'
  }
];

const PLAN_3_DAYS = [
  {
    day: 14, date: '14 jun', title: 'Día 1 — Fundamentos',
    hours: '4-5h',
    tasks: [
      'Nivel 1: Clase File + MiniTerminal (estudiar + mini test)',
      'Nivel 2: Streams de bytes (FileInputStream, DataStream)',
      'Nivel 3: Streams de caracteres y UTF-8',
      'Repaso rápido de errores al acabar cada nivel'
    ]
  },
  {
    day: 15, date: '15 jun', title: 'Día 2 — Práctica intensiva',
    hours: '5-6h',
    tasks: [
      'Nivel 4: Decorator + try-with-resources',
      'Nivel 5: RandomAccessFile',
      'Nivel 6: Serialización (transient, static)',
      'Nivel 7: Excepciones (throw/throws, Scanner)',
      'Minijuegos contrarreloj y repaso de fallos'
    ]
  },
  {
    day: 16, date: '16 jun', title: 'Día 3 — Simulacros y cierre',
    hours: '5-6h',
    tasks: [
      'Nivel 8: Regex + HTML + Jackson',
      '2 simulacros de examen completos',
      'Repasar TODAS las preguntas débiles',
      'Jefe final + memorizar tablas de combinaciones de streams',
      'Revisar errores típicos de cada bloque'
    ]
  },
  {
    day: 17, date: '17 jun', title: 'Día EXAMEN — Repaso express',
    hours: '1-2h antes',
    tasks: [
      'Repaso rápido (10 preguntas)',
      'Releer resúmenes de niveles débiles',
      'Recordar: File.separator, UTF-8, transient/static, throw vs throws',
      'Tabla Decorator: FIS→BIS→DIS y FIS→ISR→BR',
      '¡Confianza y descanso!'
    ]
  }
];

/* ========== STATE ========== */
let state = loadState();
let gameSession = null;
let timerInterval = null;
let studyStartTime = Date.now();

function defaultState() {
  return {
    xp: 0,
    playerLevel: 1,
    streak: 0,
    lastStudyDate: null,
    levelsCompleted: [],
    levelProgress: {},
    correct: 0,
    wrong: 0,
    weakQuestions: {},
    masteredQuestions: [],
    badges: [],
    studyMinutes: 0,
    examsTaken: 0,
    bestExamScore: 0,
    topicStats: {}
  };
}

function loadState() {
  try {
    const saved = localStorage.getItem(CONFIG.storageKey);
    if (saved) return { ...defaultState(), ...JSON.parse(saved) };
  } catch (e) { /* ignore */ }
  return defaultState();
}

function saveState() {
  const mins = Math.floor((Date.now() - studyStartTime) / 60000);
  if (mins > 0) state.studyMinutes += mins;
  studyStartTime = Date.now();
  localStorage.setItem(CONFIG.storageKey, JSON.stringify(state));
}

function updateStreak() {
  const today = new Date().toDateString();
  const last = state.lastStudyDate;
  if (last === today) return;
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  if (last === yesterday.toDateString()) state.streak++;
  else if (last !== today) state.streak = 1;
  state.lastStudyDate = today;
  if (state.streak >= 3) earnBadge('streak3');
}

/* ========== BADGES & XP ========== */
function earnBadge(id) {
  if (!state.badges.includes(id)) {
    state.badges.push(id);
    const b = BADGES.find(x => x.id === id);
    if (b) showToast(`🏅 Insignia: ${b.name}`);
  }
}

function addXP(amount) {
  state.xp += amount;
  const newLevel = Math.floor(state.xp / 500) + 1;
  if (newLevel > state.playerLevel) {
    state.playerLevel = newLevel;
    showToast(`⬆️ ¡Nivel ${newLevel}!`);
  }
}

function recordAnswer(qId, correct, topic) {
  if (!state.topicStats[topic]) state.topicStats[topic] = { correct: 0, wrong: 0 };
  if (correct) {
    state.correct++;
    state.topicStats[topic].correct++;
    addXP(CONFIG.xpPerCorrect);
    if (state.correct === 1) earnBadge('first_quiz');
    if (state.weakQuestions[qId]) {
      state.weakQuestions[qId].streak = (state.weakQuestions[qId].streak || 0) + 1;
      if (state.weakQuestions[qId].streak >= CONFIG.weakThreshold) {
        delete state.weakQuestions[qId];
        state.masteredQuestions.push(qId);
        showToast('✅ Pregunta débil dominada');
      }
    }
  } else {
    state.wrong++;
    state.topicStats[topic].wrong++;
    state.weakQuestions[qId] = { fails: (state.weakQuestions[qId]?.fails || 0) + 1, streak: 0 };
  }
  saveState();
}

/* ========== NAVIGATION ========== */
function showView(id) {
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  document.getElementById('view-' + id)?.classList.add('active');
  window.scrollTo(0, 0);
}

function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.hidden = false;
  setTimeout(() => { t.hidden = true; }, 2500);
}

/* ========== DASHBOARD ========== */
function renderDashboard() {
  const now = new Date();
  const diff = CONFIG.examDate - now;
  const days = Math.max(0, Math.ceil(diff / 86400000));
  document.getElementById('countdown-days').textContent = days;

  const totalLevels = LEVELS.length;
  const completed = state.levelsCompleted.length;
  const pct = Math.round((completed / totalLevels) * 100);
  document.getElementById('stat-progress').textContent = pct + '%';
  document.getElementById('progress-bar').style.width = pct + '%';
  document.getElementById('stat-xp').textContent = state.xp;
  document.getElementById('stat-level').textContent = state.playerLevel;
  document.getElementById('stat-streak').textContent = state.streak;
  const total = state.correct + state.wrong;
  const acc = total ? Math.round((state.correct / total) * 100) : 0;
  document.getElementById('stat-accuracy').textContent = acc + '%';
  const hrs = Math.floor(state.studyMinutes / 60);
  const mins = state.studyMinutes % 60;
  document.getElementById('stat-time').textContent = hrs > 0 ? `${hrs}h ${mins}m` : `${mins}m`;

  const weakCount = Object.keys(state.weakQuestions).length;
  document.getElementById('weak-count-label').textContent = `${weakCount} preguntas débiles`;
  document.getElementById('badges-count').textContent = `${state.badges.length}/${BADGES.length}`;

  const preview = document.getElementById('badges-preview');
  preview.innerHTML = BADGES.slice(0, 6).map(b => {
    const earned = state.badges.includes(b.id);
    return `<div class="badge-mini ${earned ? 'earned' : ''}" title="${b.name}">${earned ? b.icon : '🔒'}</div>`;
  }).join('');
}

/* ========== LEVELS ========== */
function renderLevelsMap() {
  const map = document.getElementById('levels-map');
  const firstIncomplete = LEVELS.find(lv => !state.levelsCompleted.includes(lv.id))?.id;
  map.innerHTML = LEVELS.map((lv) => {
    const completed = state.levelsCompleted.includes(lv.id);
    const isCurrent = lv.id === firstIncomplete;
    const prog = state.levelProgress[lv.id] || 0;
    return `<div class="level-card ${completed ? 'completed' : ''} ${isCurrent ? 'current' : ''}" data-level="${lv.id}">
      <div class="level-num">${lv.id}</div>
      <div class="level-info"><h3>${lv.title}</h3><p>${lv.desc}</p></div>
      <div class="level-status">${completed ? '✅' : '▶️'}</div>
      <div class="level-progress-bar"><div class="level-progress-fill" style="width:${prog}%"></div></div>
    </div>`;
  }).join('');

  map.querySelectorAll('.level-card').forEach(card => {
    card.addEventListener('click', () => openLevel(+card.dataset.level));
  });
}

function openLevel(id) {
  const lv = LEVELS.find(l => l.id === id);
  if (!lv) return;
  gameSession = { levelId: id };
  document.getElementById('level-detail-title').textContent = `Nivel ${id}: ${lv.title}`;
  document.getElementById('level-content').innerHTML = `
    <div class="study-panel">
      <p style="margin-bottom:1rem;color:var(--text-muted)">${lv.summary}</p>
      <div class="tag-list">${lv.concepts.slice(0, 4).map(c => `<span class="tag key">${c.substring(0, 40)}...</span>`).join('')}</div>
    </div>`;
  showView('level-detail');
}

function renderStudy(levelId) {
  const lv = LEVELS.find(l => l.id === levelId);
  if (!lv) return;
  document.getElementById('study-title').textContent = lv.title;
  document.getElementById('study-panel').innerHTML = `
    <div class="study-section"><h3>📌 Resumen</h3><p>${lv.summary}</p></div>
    <div class="study-section"><h3>🔑 Conceptos clave</h3><ul>${lv.concepts.map(c => `<li>${c}</li>`).join('')}</ul></div>
    <div class="study-section"><h3>💻 Ejemplos</h3>${lv.examples.map(e => `<div class="code-block">${e}</div>`).join('')}</div>
    <div class="study-section"><h3>⚠️ Errores típicos</h3><div class="tag-list">${lv.errors.map(e => `<span class="tag error">${e}</span>`).join('')}</div></div>`;
  showView('study');
}

/* ========== GAME ENGINE ========== */
function getQuestions(filter) {
  let pool = [...QUESTIONS];
  if (filter.level) pool = pool.filter(q => q.level === filter.level);
  if (filter.weak) {
    const ids = Object.keys(state.weakQuestions);
    pool = pool.filter(q => ids.includes(q.id));
    if (!pool.length) pool = QUESTIONS.filter(q => ids.length === 0 || ids.includes(q.id));
  }
  if (filter.excludeMastered) pool = pool.filter(q => !state.masteredQuestions.includes(q.id));
  shuffle(pool);
  const count = filter.count || pool.length;
  return pool.slice(0, Math.min(count, pool.length));
}

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function startGame(mode, opts = {}) {
  updateStreak();
  let questions, label, timer = null;

  switch (mode) {
    case 'quiz':
      questions = getQuestions({ level: opts.level, count: 6 });
      label = `Mini test — Nivel ${opts.level}`;
      break;
    case 'boss':
      questions = getQuestions({ level: opts.level, count: 8 });
      label = `Reto final — Nivel ${opts.level}`;
      break;
    case 'quick':
      questions = getQuestions({ count: 10, excludeMastered: false });
      label = 'Repaso rápido';
      break;
    case 'weak':
      questions = getQuestions({ weak: true, count: 10 });
      if (!questions.length) { showToast('¡No tienes fallos pendientes!'); return; }
      label = 'Repaso de fallos';
      break;
    case 'exam':
      questions = getQuestions({ count: CONFIG.examQuestions });
      label = 'Simulacro de examen';
      timer = CONFIG.examMinutes * 60;
      break;
    case 'final-boss':
      questions = getQuestions({ count: 15 });
      label = 'Jefe final';
      timer = 600;
      break;
    case 'timed':
      questions = getQuestions({ count: 8 });
      label = 'Contrarreloj';
      timer = 90;
      break;
    default:
      return;
  }

  if (!questions.length) { showToast('No hay preguntas disponibles'); return; }

  gameSession = {
    mode, label, questions, index: 0, results: [],
    levelId: opts.level, timer, timerLeft: timer
  };

  document.getElementById('game-mode-label').textContent = label;
  showView('game');
  if (timer) startTimer();
  renderQuestion();
}

function startTimer() {
  const el = document.getElementById('game-timer');
  const val = document.getElementById('timer-value');
  el.hidden = false;
  val.textContent = gameSession.timerLeft;
  clearInterval(timerInterval);
  timerInterval = setInterval(() => {
    gameSession.timerLeft--;
    val.textContent = gameSession.timerLeft;
    if (gameSession.timerLeft <= 0) {
      clearInterval(timerInterval);
      finishGame();
    }
  }, 1000);
}

function renderQuestion() {
  const s = gameSession;
  const q = s.questions[s.index];
  const body = document.getElementById('game-body');
  const footer = document.getElementById('game-footer');
  document.getElementById('game-progress-label').textContent = `${s.index + 1}/${s.questions.length}`;

  let html = `<span class="question-topic">${q.topic}</span><div class="question-text">${q.q}</div>`;

  switch (q.type) {
    case 'test':
    case 'error':
      if (q.code) html += `<div class="error-detect">${q.code}</div>`;
      html += '<div class="options-grid">' + q.options.map((o, i) =>
        `<button class="option-btn" data-idx="${i}">${o}</button>`).join('') + '</div>';
      break;
    case 'tf':
      html += `<div class="tf-buttons">
        <button class="option-btn" data-tf="true">✅ Verdadero</button>
        <button class="option-btn" data-tf="false">❌ Falso</button>
      </div>`;
      break;
    case 'fill':
      html += `<input class="fill-input" id="fill-answer" placeholder="Escribe tu respuesta..." autocomplete="off">
        <div style="margin-top:0.75rem"><button class="btn primary" id="btn-check-fill">Comprobar</button></div>`;
      break;
    case 'order':
      const shuffled = shuffle([...q.items]);
      html += '<div class="order-list" id="order-list">' +
        shuffled.map((item, i) => `<div class="order-item" draggable="true" data-text="${item}"><span class="order-handle">☰</span>${item}</div>`).join('') +
        '</div><div style="margin-top:0.75rem"><button class="btn primary" id="btn-check-order">Comprobar orden</button></div>';
      break;
    case 'match':
      const left = q.pairs.map((p, i) => ({ id: i, text: p[0] }));
      const right = shuffle(q.pairs.map((p, i) => ({ id: i, text: p[1] })));
      html += `<div class="match-grid">
        <div class="match-col" id="match-left"><h4>Concepto</h4>${left.map(l => `<div class="match-item" data-side="left" data-id="${l.id}">${l.text}</div>`).join('')}</div>
        <div class="match-col" id="match-right"><h4>Definición</h4>${right.map(r => `<div class="match-item" data-side="right" data-id="${r.id}">${r.text}</div>`).join('')}</div>
      </div>`;
      gameSession.matchSelected = null;
      gameSession.matchPairs = q.pairs;
      gameSession.matchDone = 0;
      break;
  }

  body.innerHTML = html;
  footer.innerHTML = '';

  bindQuestionEvents(q);
}

function bindQuestionEvents(q) {
  const body = document.getElementById('game-body');

  body.querySelectorAll('.option-btn[data-idx]').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = +btn.dataset.idx;
      checkAnswer(idx === q.answer, q, idx);
    });
  });

  body.querySelectorAll('.option-btn[data-tf]').forEach(btn => {
    btn.addEventListener('click', () => {
      const val = btn.dataset.tf === 'true';
      checkAnswer(val === q.answer, q, val);
    });
  });

  document.getElementById('btn-check-fill')?.addEventListener('click', () => {
    const val = document.getElementById('fill-answer').value.trim();
    const correct = val.toLowerCase() === q.answer.toLowerCase();
    checkAnswer(correct, q);
  });

  document.getElementById('fill-answer')?.addEventListener('keydown', e => {
    if (e.key === 'Enter') document.getElementById('btn-check-fill')?.click();
  });

  document.getElementById('btn-check-order')?.addEventListener('click', () => {
    const items = [...document.querySelectorAll('#order-list .order-item')].map(el => el.dataset.text);
    const correct = JSON.stringify(items) === JSON.stringify(q.answer.map(i => q.items[i]));
    checkAnswer(correct, q);
  });

  setupDragDrop();

  body.querySelectorAll('.match-item').forEach(item => {
    item.addEventListener('click', () => handleMatchClick(item, q));
  });
}

function setupDragDrop() {
  const list = document.getElementById('order-list');
  if (!list) return;
  let dragEl = null;
  list.querySelectorAll('.order-item').forEach(item => {
    item.addEventListener('dragstart', () => { dragEl = item; item.classList.add('dragging'); });
    item.addEventListener('dragend', () => item.classList.remove('dragging'));
    item.addEventListener('dragover', e => {
      e.preventDefault();
      const after = getDragAfter(list, e.clientY);
      if (after) list.insertBefore(dragEl, after);
      else list.appendChild(dragEl);
    });
  });
}

function getDragAfter(container, y) {
  const els = [...container.querySelectorAll('.order-item:not(.dragging)')];
  return els.reduce((closest, child) => {
    const box = child.getBoundingClientRect();
    const offset = y - box.top - box.height / 2;
    if (offset < 0 && offset > closest.offset) return { offset, element: child };
    return closest;
  }, { offset: Number.NEGATIVE_INFINITY }).element;
}

function handleMatchClick(item, q) {
  if (item.classList.contains('matched')) return;
  const s = gameSession;

  if (!s.matchSelected) {
    s.matchSelected = item;
    item.classList.add('selected');
    return;
  }

  if (s.matchSelected === item) {
    item.classList.remove('selected');
    s.matchSelected = null;
    return;
  }

  if (s.matchSelected.dataset.side === item.dataset.side) {
    s.matchSelected.classList.remove('selected');
    s.matchSelected = item;
    item.classList.add('selected');
    return;
  }

  const id1 = s.matchSelected.dataset.id;
  const id2 = item.dataset.id;
  const correct = id1 === id2;

  if (correct) {
    s.matchSelected.classList.remove('selected');
    s.matchSelected.classList.add('matched');
    item.classList.add('matched');
    s.matchDone++;
    s.matchSelected = null;
    if (s.matchDone === q.pairs.length) {
      setTimeout(() => checkAnswer(true, q), 400);
    }
  } else {
    item.classList.add('wrong-match');
    s.matchSelected.classList.add('wrong-match');
    setTimeout(() => {
      item.classList.remove('wrong-match', 'selected');
      s.matchSelected?.classList.remove('wrong-match', 'selected');
      s.matchSelected = null;
    }, 600);
  }
}

function checkAnswer(correct, q, selectedIdx) {
  recordAnswer(q.id, correct, q.topic);
  gameSession.results.push({ q, correct });

  const body = document.getElementById('game-body');
  body.querySelectorAll('.option-btn').forEach(btn => {
    btn.disabled = true;
    if (btn.dataset.idx !== undefined) {
      const idx = +btn.dataset.idx;
      if (idx === q.answer) btn.classList.add('correct');
      if (selectedIdx !== undefined && idx === selectedIdx && !correct) btn.classList.add('wrong');
    }
    if (btn.dataset.tf !== undefined) {
      const val = btn.dataset.tf === 'true';
      if (val === q.answer) btn.classList.add('correct');
      if (btn.dataset.tf === String(selectedIdx) && !correct) btn.classList.add('wrong');
    }
  });

  const fb = document.createElement('div');
  fb.className = `feedback-box ${correct ? 'correct' : 'wrong'}`;
  fb.innerHTML = `${correct ? '✅ Correcto' : '❌ Incorrecto'} — ${q.explain}`;
  body.appendChild(fb);

  document.getElementById('game-footer').innerHTML =
    `<button class="btn primary" id="btn-next">${gameSession.index < gameSession.questions.length - 1 ? 'Siguiente →' : 'Ver resultados'}</button>`;

  document.getElementById('btn-next').addEventListener('click', () => {
    gameSession.index++;
    if (gameSession.index < gameSession.questions.length) renderQuestion();
    else finishGame();
  });
}

function finishGame() {
  clearInterval(timerInterval);
  document.getElementById('game-timer').hidden = true;

  const s = gameSession;
  const correct = s.results.filter(r => r.correct).length;
  const total = s.results.length;
  const score = Math.round((correct / total) * 10 * 10) / 10;

  if (s.mode === 'exam') {
    state.examsTaken++;
    if (score > state.bestExamScore) state.bestExamScore = score;
    if (score >= 5) earnBadge('exam_pass');
  }

  if (s.mode === 'boss' && score >= 5 && s.levelId) {
    const prog = Math.min(100, (state.levelProgress[s.levelId] || 0) + 50);
    state.levelProgress[s.levelId] = prog;
    if (score >= 7 && !state.levelsCompleted.includes(s.levelId)) {
      state.levelsCompleted.push(s.levelId);
      addXP(CONFIG.xpPerLevel);
      earnBadge('level' + s.levelId);
      if (state.levelsCompleted.length === LEVELS.length) earnBadge('level8');
      showToast(`🎉 ¡Nivel ${s.levelId} completado!`);
    }
  }

  if (s.mode === 'final-boss' && score >= 6) earnBadge('boss');

  saveState();

  const weakTopics = {};
  s.results.filter(r => !r.correct).forEach(r => {
    weakTopics[r.q.topic] = (weakTopics[r.q.topic] || 0) + 1;
  });
  const recommendations = Object.entries(weakTopics)
    .sort((a, b) => b[1] - a[1])
    .map(([t]) => t);

  document.getElementById('results-panel').innerHTML = `
    <div class="score-circle" style="--score-pct:${(correct / total) * 100}%">
      <span class="score-value">${score}</span>
    </div>
    <p class="score-label">Nota sobre 10 · ${correct}/${total} correctas</p>
    <div class="results-summary">
      <h3>Detalle de respuestas</h3>
      ${s.results.map(r => `<div class="result-item ${r.correct ? 'correct' : 'wrong'}">
        <span class="result-icon">${r.correct ? '✓' : '✗'}</span>
        <div><strong>${r.q.topic}</strong>: ${r.q.q.substring(0, 80)}...<br><small style="color:var(--text-muted)">${r.q.explain}</small></div>
      </div>`).join('')}
    </div>
    ${recommendations.length ? `<div class="recommend-box"><h3>📚 Temas a repasar</h3><ul>${recommendations.map(t => `<li>${t}</li>`).join('')}</ul></div>` : '<div class="recommend-box"><h3>🌟 ¡Perfecto! Sigue así</h3></div>'}
    <div style="margin-top:1rem;display:flex;gap:0.5rem;flex-wrap:wrap">
      <button class="btn primary" data-action="weak-review">Repasar fallos</button>
      <button class="btn secondary" data-back="dashboard">Dashboard</button>
    </div>`;

  document.querySelector('[data-action="weak-review"]')?.addEventListener('click', () => startGame('weak'));
  showView('results');
  renderDashboard();
}

/* ========== PRACTICES ========== */
function renderPractices() {
  const list = document.getElementById('practice-list');
  list.innerHTML = PRACTICES.map((p, idx) => `
    <article class="practice-card">
      <div class="practice-head">
        <span class="practice-num">${idx + 1}</span>
        <div>
          <h3>${p.title}</h3>
          <span class="practice-level">${p.level}</span>
        </div>
      </div>
      <p class="practice-goal">${p.goal}</p>
      <div class="practice-grid">
        <section>
          <h4>✅ Enunciado</h4>
          <ol>${p.tasks.map(t => `<li>${t}</li>`).join('')}</ol>
        </section>
        <section>
          <h4>💡 Pistas</h4>
          <ul>${p.hints.map(h => `<li>${h}</li>`).join('')}</ul>
        </section>
      </div>
      <div class="practice-check"><strong>Comprobación:</strong> ${p.check}</div>
    </article>`).join('');
}

/* ========== PLAN ========== */
function renderPlan() {
  const today = new Date().getDate();
  document.getElementById('plan-timeline').innerHTML = PLAN_3_DAYS.map(d => {
    const cls = d.day === today ? 'today' : d.day < today ? 'past' : '';
    return `<div class="plan-day ${cls}">
      <div class="plan-day-header">
        <div class="plan-day-num">${d.day === 17 ? '🎯' : d.day - 13}</div>
        <div><h3>${d.title}</h3><span class="date">${d.date}</span></div>
      </div>
      <ul class="plan-tasks">${d.tasks.map(t => `<li>${t}</li>`).join('')}</ul>
      <div class="plan-time">⏱️ Tiempo estimado: ${d.hours}</div>
    </div>`;
  }).join('');
}

/* ========== STATS ========== */
function renderStats() {
  const total = state.correct + state.wrong;
  const topics = Object.entries(state.topicStats)
    .map(([name, s]) => ({ name, ...s, rate: s.correct + s.wrong ? s.wrong / (s.correct + s.wrong) : 0 }))
    .sort((a, b) => b.rate - a.rate);

  document.getElementById('stats-panel').innerHTML = `
    <div class="stat-block">
      <h3>Resumen general</h3>
      <p>✅ Aciertos: <strong>${state.correct}</strong> · ❌ Fallos: <strong>${state.wrong}</strong></p>
      <p>📊 Porcentaje de acierto: <strong>${total ? Math.round((state.correct / total) * 100) : 0}%</strong></p>
      <p>📝 Simulacros: <strong>${state.examsTaken}</strong> · Mejor nota: <strong>${state.bestExamScore}/10</strong></p>
      <p>⏱️ Tiempo estudiado: <strong>${Math.floor(state.studyMinutes / 60)}h ${state.studyMinutes % 60}m</strong></p>
    </div>
    <div class="stat-block">
      <h3>Temas más débiles</h3>
      ${topics.length ? topics.slice(0, 8).map(t => `<div class="weak-topic">
        <span>${t.name} (${t.wrong} fallos)</span>
        <div class="weak-bar"><div class="weak-bar-fill" style="width:${Math.round(t.rate * 100)}%"></div></div>
      </div>`).join('') : '<p style="color:var(--text-muted)">Aún no hay datos. ¡Empieza a practicar!</p>'}
    </div>
    <div class="stat-block">
      <h3>Preguntas débiles pendientes: ${Object.keys(state.weakQuestions).length}</h3>
      <p style="color:var(--text-muted);font-size:0.88rem">Las preguntas falladas aparecen más en repasos. Al acertar ${CONFIG.weakThreshold} veces seguidas se marcan como dominadas.</p>
    </div>`;
}

function renderBadges() {
  document.getElementById('badges-grid').innerHTML = BADGES.map(b => {
    const earned = state.badges.includes(b.id);
    return `<div class="badge-card ${earned ? 'earned' : 'locked'}">
      <div class="badge-icon">${earned ? b.icon : '🔒'}</div>
      <div class="badge-name">${b.name}</div>
      <div class="badge-desc">${b.desc}</div>
    </div>`;
  }).join('');
}

/* ========== INIT ========== */
function init() {
  renderDashboard();
  updateStreak();
  saveState();

  document.querySelectorAll('[data-action]').forEach(btn => {
    btn.addEventListener('click', () => {
      const action = btn.dataset.action;
      switch (action) {
        case 'levels': renderLevelsMap(); showView('levels'); break;
        case 'quick-review': startGame('quick'); break;
        case 'weak-review': startGame('weak'); break;
        case 'practices': renderPractices(); showView('practices'); break;
        case 'exam': startGame('exam'); break;
        case 'boss': startGame('final-boss'); break;
        case 'plan': renderPlan(); showView('plan'); break;
        case 'stats': renderStats(); showView('stats'); break;
        case 'badges': renderBadges(); showView('badges'); break;
      }
    });
  });

  document.querySelectorAll('[data-back]').forEach(btn => {
    btn.addEventListener('click', () => {
      const dest = btn.dataset.back || 'dashboard';
      if (dest === 'levels') { renderLevelsMap(); showView('levels'); }
      else { renderDashboard(); showView('dashboard'); }
    });
  });

  document.getElementById('btn-level-study')?.addEventListener('click', () => {
    if (gameSession?.levelId) renderStudy(gameSession.levelId);
  });

  document.getElementById('btn-level-quiz')?.addEventListener('click', () => {
    if (gameSession?.levelId) startGame('quiz', { level: gameSession.levelId });
  });

  document.getElementById('btn-level-boss')?.addEventListener('click', () => {
    if (gameSession?.levelId) startGame('boss', { level: gameSession.levelId });
  });

  document.getElementById('btn-reset')?.addEventListener('click', () => {
    if (confirm('¿Seguro que quieres borrar todo el progreso?')) {
      localStorage.removeItem(CONFIG.storageKey);
      state = defaultState();
      studyStartTime = Date.now();
      renderDashboard();
      showToast('Progreso reiniciado');
    }
  });

  setInterval(saveState, 120000);
}

document.addEventListener('DOMContentLoaded', init);
