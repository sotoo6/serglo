import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

// PrimeNG
import { TabsModule } from 'primeng/tabs';
import { AccordionModule } from 'primeng/accordion';
import { ButtonModule } from 'primeng/button';

@Component({
   selector: 'app-feature3',
   standalone: true,
   imports: [CommonModule, TabsModule, AccordionModule, ButtonModule],
   templateUrl: './feature3.component.html',
   styles: [`
    :host {
      display: block;
    }
  `]
})
export class Feature3Component {

   tabActivo = signal(0);

   constructor(private router: Router) {}

   volver(): void {
      this.router.navigate(['/app']);
   }

   datosPhp = [
      {
         titulo: 'PHP nació en 1994 como "Personal Home Page"',
         detalle: 'Rasmus Lerdorf lo creó originalmente como un conjunto de scripts CGI escritos en C para rastrear las visitas a su currículum online. La primera versión pública fue "Personal Home Page Tools" en 1995. Con el tiempo, Andi Gutmans y Zeev Suraski reescribieron el parser dando lugar a PHP 3, y el acrónimo pasó a ser recursivo: "PHP: Hypertext Preprocessor". Hoy alimenta cerca del 77% de los sitios web con backend conocido, desde blogs hasta plataformas bancarias.'
      },
      {
         titulo: 'El elefante se llama elePHPant',
         detalle: 'La mascota oficial de PHP es un elefante azul diseñado por Vincent Pontier en 1998. El nombre "elePHPant" es un juego de palabras con PHP dentro de "elephant". Existen versiones físicas de peluche que se regalan en conferencias PHP alrededor del mundo, y hay ediciones de coleccionista en diferentes colores (rojo para Laravel, verde para Symfony, etc.). Se ha convertido en un símbolo de identidad para la comunidad PHP global.'
      },
      {
         titulo: 'PHP 8 trajo el JIT Compiler',
         detalle: 'El compilador Just-In-Time (JIT) de PHP 8.0, basado en DynASM, compila código a instrucciones máquina nativas en tiempo de ejecución. En benchmarks de cálculo intensivo (como Mandelbrot o criptografía), el rendimiento mejora hasta un 3x respecto a PHP 7.4. Sin embargo, en aplicaciones web típicas (I/O bound) la mejora es marginal, porque el cuello de botella suele estar en la red o la base de datos, no en la CPU. Donde realmente brilla es en machine learning, procesamiento de imágenes y cálculos científicos con PHP.'
      },
      {
         titulo: 'Composer revolucionó el ecosistema',
         detalle: 'Antes de Composer (2012), gestionar dependencias en PHP era un proceso completamente manual: descargar ZIPs, copiar carpetas, resolver conflictos de versiones a mano. Inspirado en npm (Node.js) y Bundler (Ruby), Composer introdujo el archivo composer.json para declarar dependencias y un autoloader PSR-4. Hoy, su repositorio central Packagist aloja más de 350.000 paquetes con miles de millones de instalaciones acumuladas. Composer 2 (2020) mejoró la velocidad de instalación hasta 2x y redujo el consumo de memoria drásticamente.'
      },
      {
         titulo: 'Laravel es el framework más popular',
         detalle: 'Creado por Taylor Otwell en 2011, Laravel domina el ecosistema PHP con características como Eloquent ORM (un Active Record elegante), Blade templates (compilados a PHP nativo), Artisan CLI, queues, broadcasting en tiempo real, y un ecosistema completo que incluye Forge (deployment), Vapor (serverless en AWS Lambda), Nova (panel de admin), Livewire (interactividad sin JavaScript) y Inertia.js (SPAs con Vue/React). Su filosofía de "developer happiness" y su documentación excepcional han atraído a millones de desarrolladores.'
      },
      {
         titulo: 'PHP no tiene tipado estricto nativo por defecto',
         detalle: 'Aunque PHP 7.0 introdujo declare(strict_types=1) y type hints para parámetros y retornos, el lenguaje sigue siendo fundamentalmente de tipado dinámico: los tipos se resuelven en runtime, no en compilación. PHP 8.0 añadió union types (string|int), PHP 8.1 trajo intersection types (Countable&Iterator) y enums nativos, y PHP 8.2 añadió tipos DNF (Disjunctive Normal Form). Herramientas como PHPStan y Psalm realizan análisis estático para detectar errores de tipos antes de ejecutar, acercando PHP a la experiencia de TypeScript.'
      },
      {
         titulo: 'WordPress mueve el 43% de la web',
         detalle: 'WordPress, escrito enteramente en PHP, es el CMS más usado del mundo con una cuota del 43% de todos los sitios web. Esto incluye desde blogs personales hasta sitios como The New York Times, BBC America, y la Casa Blanca. Su ecosistema cuenta con más de 60.000 plugins gratuitos y 12.000 temas. Esta dominancia convierte a PHP en el lenguaje con mayor presencia en servidores web a nivel global, y garantiza que la demanda de desarrolladores PHP seguirá existiendo durante años.'
      },
      {
         titulo: 'PHP 8.1 introdujo las Fibers',
         detalle: 'Las Fibers son la base para concurrencia cooperativa en PHP, permitiendo pausar y reanudar la ejecución de funciones sin bloquear el hilo principal. A diferencia de los generators, las Fibers pueden pausarse desde cualquier punto del call stack. Frameworks como AMPHP y ReactPHP las usan internamente para ofrecer I/O asíncrono transparente. Con Fibers, puedes hacer 100 llamadas HTTP en paralelo sin threads ni callbacks, algo impensable en PHP 7. Es el primer paso de PHP hacia un modelo de concurrencia moderno similar a goroutines en Go.'
      },
      {
         titulo: 'El naming de funciones es inconsistente a propósito',
         detalle: 'Funciones como str_replace vs strpos, array_push vs array_pop, htmlspecialchars vs htmlentities, in_array vs array_search... La inconsistencia viene de que PHP adoptó nombres directamente de las funciones C estándar (strlen, strcmp, strstr) sin establecer una convención unificada. Cuando se añadían nuevas funciones, se copiaba el estilo de la función C equivalente o se inventaba uno nuevo. El RFC para unificar nombres fue rechazado por romper retrocompatibilidad. Este "legacy" es uno de los argumentos más usados por los detractores de PHP, pero también demuestra la prioridad del lenguaje: no romper código existente.'
      },
      {
         titulo: 'PHP-FPM cambió el modelo de despliegue',
         detalle: 'FastCGI Process Manager permite gestionar pools de workers PHP independientes del servidor web (Apache, Nginx). Cada worker es un proceso separado que maneja una request completa y muere (share-nothing architecture). Esto es radicalmente diferente a Node.js (un solo proceso event-loop) o Java (threads en un proceso largo). Las ventajas: si un worker se cuelga, no afecta a los demás; la memoria se libera completamente entre requests; y escalar es tan simple como aumentar el número de workers. PHP-FPM + Nginx es hoy la combinación estándar en producción, y OPcache elimina la recompilación en cada request.'
      }
   ];

   datosNest = [
      {
         titulo: 'NestJS está inspirado en Angular',
         detalle: 'Kamil Myśliwiec creó NestJS en 2017 aplicando los mismos principios de Angular al mundo del backend: decoradores para metadatos, inyección de dependencias con tokens, y una estructura modular que fuerza la separación de responsabilidades. Si vienes de Angular, la curva de aprendizaje es mínima porque los conceptos son idénticos: @Module define dependencias, @Injectable marca servicios, y el ciclo de vida (onModuleInit, onApplicationBootstrap) es análogo a los hooks de componente. Esta filosofía "opinionated" elimina las decisiones de arquitectura que consumen tiempo en Express puro.'
      },
      {
         titulo: 'Usa decoradores para todo',
         detalle: '@Controller, @Get, @Post, @Injectable, @Module, @Param, @Body, @Query, @Headers, @UseGuards, @UseInterceptors, @UsePipes... NestJS hace un uso intensivo de decoradores TypeScript (stage 3 proposal), lo que hace el código extremadamente declarativo. Un endpoint queda descrito en 3 líneas: el decorador de ruta, el decorador de método HTTP, y los decoradores de parámetros. Además puedes crear tus propios decoradores personalizados con createParamDecorator() para extraer datos del request de forma reutilizable (ej: @CurrentUser para obtener el usuario autenticado).'
      },
      {
         titulo: 'Soporta Express y Fastify',
         detalle: 'NestJS es agnóstico al framework HTTP subyacente gracias a una capa de abstracción (Platform). Por defecto usa Express (el más popular, con mayor ecosistema de middlewares), pero puedes cambiarlo a Fastify con una sola línea: NestFactory.create<NestFastifyApplication>(AppModule, new FastifyAdapter()). Fastify ofrece hasta 2x más requests/segundo en benchmarks, un sistema de plugins propio, y validación de schemas JSON integrada. La migración es transparente: tu código de controllers y services no cambia.'
      },
      {
         titulo: 'Tiene un CLI potentísimo',
         detalle: 'El CLI de Nest (@nestjs/cli) es mucho más que un generador de boilerplate. "nest generate resource usuarios" crea de golpe: controller con CRUD completo, service con métodos base, module con imports, DTOs de create y update, y archivos de test .spec.ts, todo con la estructura de carpetas correcta. También soporta monorepos (nest generate app/lib), build en modo watch, y compilación con SWC (hasta 20x más rápido que TypeScript compiler). El comando "nest info" te muestra versiones de todas las dependencias Nest instaladas para diagnosticar problemas.'
      },
      {
         titulo: 'Guards, Pipes, Interceptors y Filters',
         detalle: 'NestJS implementa un pipeline de request con 4 capas bien diferenciadas que se ejecutan en orden: 1) Guards: deciden si la request puede continuar (autenticación, roles, throttling). 2) Interceptors "before": transforman la request antes de llegar al handler (logging, caché). 3) Pipes: validan y transforman los datos de entrada (ValidationPipe con class-validator, ParseIntPipe). 4) Handler: tu lógica de negocio. 5) Interceptors "after": transforman la respuesta (mapeo, serialización). 6) Exception Filters: capturan errores y devuelven respuestas HTTP consistentes. Cada capa puede aplicarse a nivel de método, controller o globalmente.'
      },
      {
         titulo: 'Microservicios nativos',
         detalle: 'NestJS soporta de serie transportes para microservicios: TCP, Redis Pub/Sub, RabbitMQ (AMQP), Apache Kafka, NATS, MQTT, y gRPC. Lo brillante es que convertir un monolito en microservicios requiere cambios mínimos: reemplazas @Controller por @MessagePattern/@EventPattern, y el mismo código de servicio funciona. El patrón CQRS (Command Query Responsibility Segregation) está soportado con @nestjs/cqrs. Para comunicación síncrona usas MessagePattern (request-response), y para eventos asíncronos usas EventPattern (fire-and-forget). Todo con tipado TypeScript de extremo a extremo.'
      },
      {
         titulo: 'TypeORM y Prisma se integran de serie',
         detalle: 'NestJS tiene módulos oficiales para los ORMs más populares: @nestjs/typeorm (Active Record o Data Mapper), @nestjs/sequelize, @nestjs/mongoose (para MongoDB), y MikroORM. Prisma se integra con un simple PrismaService que extiende PrismaClient. TypeORM es la opción más popular en Nest gracias a los decoradores (@Entity, @Column, @ManyToOne) que encajan con la filosofía del framework. Para proyectos nuevos, Prisma está ganando terreno por su schema declarativo, migraciones automáticas, y Prisma Studio (GUI para explorar datos). La capa de datos es verdaderamente plug-and-play.'
      },
      {
         titulo: 'Swagger automático con un decorador',
         detalle: '@ApiProperty(), @ApiTags(), @ApiResponse(), @ApiBearerAuth()... El paquete @nestjs/swagger genera documentación OpenAPI 3.0 automáticamente a partir de los decoradores de tus DTOs y controllers. Con SwaggerModule.setup("api", app, document) expones un /api con documentación interactiva donde puedes probar endpoints directamente desde el navegador. Los DTOs decorados con class-validator (@IsString, @IsEmail, @MinLength) se reflejan automáticamente en el schema Swagger. Además, puedes generar SDKs para frontend con openapi-generator a partir del JSON/YAML generado.'
      },
      {
         titulo: 'Testing integrado con Jest',
         detalle: 'Cada módulo generado con el CLI incluye su archivo .spec.ts preconfigurado. NestJS proporciona @nestjs/testing con Test.createTestingModule() para crear entornos de test completamente aislados. Puedes hacer override de cualquier provider con .overrideProvider(Service).useValue(mockService), lo que facilita enormemente el unit testing sin tocar bases de datos reales. Para e2e testing, NestJS integra supertest: creas una instancia real de la app y haces requests HTTP contra ella. La filosofía es que cada módulo sea testeable de forma independiente, siguiendo el principio de inversión de dependencias.'
      },
      {
         titulo: 'Es el framework Node.js de más rápido crecimiento',
         detalle: 'Con más de 70.000 estrellas en GitHub, NestJS ha superado a Koa, Hapi, Adonis y Sails en adopción. Empresas como Adidas, Roche, Capgemini, Autodesk, y Mercedes-Benz lo usan en producción. El ecosistema incluye paquetes oficiales para GraphQL (@nestjs/graphql con Apollo o Mercurius), WebSockets (@nestjs/websockets con Socket.io o ws), Server-Sent Events, Scheduling (@nestjs/schedule con cron), Health checks, y Config management. La versión 10 de NestJS (2023) modernizó los decoradores y mejoró la compatibilidad con Node.js 20+.'
      }
   ];

   datosIA = [
      {
         titulo: 'MCP (Model Context Protocol) es el estándar abierto de Anthropic',
         detalle: 'MCP (Model Context Protocol) es un protocolo abierto que estandariza cómo los modelos de IA se conectan a herramientas externas: bases de datos, APIs, sistemas de archivos, navegadores, y cualquier servicio. Piensa en MCP como un "USB universal" para la IA: define un contrato JSON-RPC entre el modelo (client) y la herramienta (server). Antes de MCP, cada integración requería código ad-hoc; ahora, un MCP server escrito una vez funciona con Claude, Claude Code, Cursor, Windsurf, y cualquier cliente compatible. El protocolo soporta tres primitivas: Tools (funciones que el modelo puede invocar), Resources (datos que el modelo puede leer), y Prompts (templates reutilizables). Anthropic lo liberó como open source en noviembre de 2024.'
      },
      {
         titulo: 'Planifica antes de codificar con IA: el prompting estratégico',
         detalle: 'El error más común al usar IA para programar es lanzarse directamente con "hazme X". Un prompt efectivo tiene estructura: 1) Contexto: qué proyecto es, qué stack usa, qué ya existe. 2) Objetivo: qué quieres lograr, no cómo hacerlo. 3) Restricciones: qué patrones seguir, qué no tocar, qué dependencias usar. 4) Ejemplos: muestra código existente similar en tu proyecto. 5) Criterio de éxito: cómo sabrás que está bien. Un prompt bien planificado de 5 minutos ahorra 30 minutos de iteraciones de corrección. La IA no lee tu mente: cuanto más contexto le des, más preciso será el resultado. Es como un briefing a un desarrollador nuevo: cuanto mejor sea el briefing, mejor será el código.'
      },
      {
         titulo: 'OpenAPI/OpenSpec: define contratos antes de implementar',
         detalle: 'La especificación OpenAPI (antes Swagger) permite definir tus endpoints REST en un archivo YAML/JSON antes de escribir una sola línea de código. Esto es revolucionario con IA: le pasas el contrato OpenSpec y puede generar consistentemente el backend (controllers, validators, DTOs), el frontend (servicios HTTP, tipos TypeScript), los tests (cases basados en los schemas), y la documentación, todo coherente con un único contrato. Herramientas como openapi-generator producen SDKs en 40+ lenguajes. El enfoque "contract-first" elimina la desincronización entre frontend y backend que causa el 80% de los bugs de integración. Además, la IA puede validar que tu implementación cumple con el contrato.'
      },
      {
         titulo: 'MCPs de filesystem: la IA que entiende tu proyecto',
         detalle: 'El MCP de filesystem permite que la IA lea, escriba, busque y analice archivos en tu proyecto local. Esto la transforma de "generador de texto que pegas en tu editor" a "colaborador que navega tu código". Puede leer tu package.json para entender las dependencias, explorar la estructura de carpetas para seguir tus convenciones, leer archivos existentes antes de modificarlos, y escribir cambios directamente. Claude Code usa esto nativamente: cuando le pides "añade un endpoint", primero lee los endpoints existentes para copiar el patrón, luego lee los modelos para entender la estructura de datos, y finalmente escribe código coherente con tu proyecto. La diferencia entre una IA con y sin acceso al filesystem es como la diferencia entre un dev que lee el repo y uno que improvisa a ciegas.'
      },
      {
         titulo: 'Divide y vencerás: tareas acotadas para resultados precisos',
         detalle: 'La IA es exponencialmente más precisa con tareas bien acotadas. En lugar de pedir "hazme un CRUD completo de usuarios con auth", divide: 1) "Crea la interfaz Usuario con estos campos". 2) "Crea el servicio con estos métodos, siguiendo el patrón de ClientesService". 3) "Crea el componente de listado como el de clientes". 4) "Añade validación al formulario con estas reglas". Cada paso puede verificarse antes de continuar. Si el paso 2 tiene un error, lo detectas antes de construir 3 capas encima. Esta técnica se llama "chain of tasks" y es análoga a los commits atómicos en Git: cada paso es coherente, verificable y reversible. Además, la ventana de contexto de la IA se aprovecha mejor cuando el foco es estrecho.'
      },
      {
         titulo: 'MCPs de base de datos: queries inteligentes sobre tu esquema real',
         detalle: 'Conectar un MCP de PostgreSQL, MySQL o SQLite permite que la IA consulte directamente tu esquema de base de datos: tablas, columnas, tipos, relaciones, índices y constraints. Ya no necesitas copiar y pegar tu schema ni explicar las foreign keys: la IA las ve directamente. Puede generar queries SQL optimizadas viendo los índices disponibles, sugerir migraciones basándose en el estado actual, detectar problemas de rendimiento (N+1, missing indexes), y generar seeders con datos realistas que respeten las constraints. El MCP de Postgres además soporta ejecución en modo read-only para exploración segura. Herramientas como Supabase MCP integran base de datos + auth + storage en una sola conexión.'
      },
      {
         titulo: 'Planning mode: revisa el plan antes de ejecutar',
         detalle: 'El modo planning (disponible en Claude Code y otros IDE agents) le pide a la IA que genere un plan detallado paso a paso ANTES de escribir código. Esto es crítico para tareas complejas: puedes revisar qué archivos va a tocar, qué enfoque va a seguir, y qué asunciones está haciendo. Si el plan tiene un error conceptual, lo corriges en 10 segundos en lugar de deshacer 15 archivos modificados. El flujo ideal es: 1) Describe la tarea. 2) Pide plan. 3) Revisa y ajusta. 4) Ejecuta. Es equivalente a un "code review preventivo": revisas la intención antes del código. En equipos, el plan se puede compartir con otro developer para alinear antes de ejecutar. Claude Code tiene un modo plan explícito (shift+tab) que separa la fase de diseño de la de implementación.'
      },
      {
         titulo: 'OpenSpec + IA = documentación que nunca se desactualiza',
         detalle: 'El mayor problema de la documentación de APIs es que se desactualiza al segundo commit. Si mantienes tu especificación OpenAPI como fuente de verdad (contract-first), la IA puede regenerar automáticamente: SDKs tipados para frontend (TypeScript, Dart, Kotlin), documentación interactiva (Swagger UI, Redoc), tests de contrato (que verifican que la implementación cumple el spec), mocks para desarrollo frontend paralelo, y colecciones de Postman/Bruno. Cuando cambia un endpoint, actualizas el spec y todo se regenera. Herramientas como Redocly CLI validan que tu spec sea correcta antes de commitear. El ciclo es: spec → review → merge → auto-generate → deploy. Nunca más "la doc dice una cosa y la API hace otra".'
      },
      {
         titulo: 'MCPs de Git: contexto histórico para decisiones informadas',
         detalle: 'Con un MCP de Git, la IA puede ver el historial completo de tu repositorio: quién cambió qué, cuándo, y por qué (a través de los mensajes de commit). Esto es enormemente poderoso: antes de refactorizar una función, la IA puede ver su evolución y entender por qué tiene esa forma. Puede detectar que un "workaround feo" se añadió por un bug específico y no debe eliminarse. Puede analizar patrones de commits para entender convenciones del equipo (conventional commits, squash merges, etc.). El git blame le da contexto sobre la madurez de cada línea de código. Y puede generar changelogs, release notes, y resúmenes de PRs automáticamente. Claude Code integra Git nativamente: lee tu historial, respeta tu .gitignore, y puede crear commits con mensajes que siguen tu convención.'
      },
      {
         titulo: 'Combina MCPs para crear workflows de desarrollo completos',
         detalle: 'El verdadero poder de los MCPs aparece al combinarlos. Un setup completo podría ser: Filesystem (leer/escribir código) + PostgreSQL (consultar schema y datos) + Git (historial y contexto) + Browser (testing visual) + Slack/Linear (contexto de tickets y comunicación). Con este stack, la IA puede: 1) Leer el ticket en Linear. 2) Explorar el código relacionado con filesystem. 3) Consultar el schema de la base de datos. 4) Escribir la implementación siguiendo patrones existentes. 5) Verificar que no rompe nada con git diff. 6) Notificar al equipo en Slack. Los MCPs también se pueden crear custom: si tu empresa tiene una API interna, puedes escribir un MCP server en Node.js o Python que la exponga. El ecosistema de MCPs crece semanalmente con contribuciones open source para todo tipo de servicios: AWS, GCP, Notion, Figma, Jira, y más.'
      }
   ];
}
