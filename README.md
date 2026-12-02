# sistema-eleitoral

Aplicativo mobile em Ionic do Sistema de Simulação de Eleição Eletrônica. Consome a API do repositório [eleicao-service](https://github.com/LeonLuz/eleicao-service).

## Requisitos

- Node.js 22 ou superior
- Back-end `eleicao-service` rodando, com Docker
- Para gerar o APK: Android Studio, com Android SDK, e JDK 21

## Rodar no navegador

Com o back-end rodando em `http://localhost:8080`:

```bash
npm install
npm start
```

O app abre em http://localhost:4200. As chamadas para `/api` e `/auth` são encaminhadas para o back-end pelo `proxy.conf.json`.

## Gerar o APK

1. Descubra o IP do computador que roda o back-end na rede local, por exemplo com `ipconfig` no Windows.
2. Coloque esse IP em `src/environments/environment.prod.ts`, no campo `apiUrl`, por exemplo `http://192.168.0.15:8080`.
3. Gere o build e o projeto Android:

```bash
npm install
npm run build
npx cap add android
npx cap sync android
```

O `npx cap add android` só é necessário na primeira vez. Depois dele, abra `android/app/src/main/AndroidManifest.xml` e adicione `android:usesCleartextTraffic="true"` na tag `<application>`, para o Android permitir requisições HTTP para a API.

4. Gere o APK:

```bash
cd android
./gradlew assembleDebug
```

No Windows, use `.\gradlew.bat assembleDebug`. O APK fica em `android/app/build/outputs/apk/debug/app-debug.apk`.

## Conexão do celular com a API

- O celular e o computador precisam estar na mesma rede Wi-Fi.
- O firewall do computador precisa liberar a porta 8080.
- Se o IP do computador mudar, não é preciso gerar outro APK: na tela de login, toque em **Servidor da API**, informe o novo endereço e salve.

## Usuário inicial

O back-end cria um chefe de seção na inicialização, com o usuário e a senha definidos no `.env` dele: `ADMIN_USERNAME` e `ADMIN_PASSWORD`.
