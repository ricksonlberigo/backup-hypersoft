<?php

namespace App\Controller;

use Symfony\Component\HttpClient\HttpClient;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Contracts\HttpClient\Exception\ClientExceptionInterface;

class ClientController extends AbstractController
{
    #[Route('/clients', name: 'clients')]
    public function index(): Response
    {
        $httpClient = HttpClient::create();
        $response = $httpClient->request('GET', 'http://127.0.0.1:8000/api/clients');

        // Decodifica a resposta JSON
        $data = $response->toArray();

        return $this->render('client/index.html.twig', [
            'data' => $data,
        ]);
    }

    #[Route('/clients/register', name: 'clients_register')]
    public function registerForm(): Response
    {
        return $this->render('client/form.html.twig');
    }

    #[Route('/clients/save', name: 'clients_save', methods: ['POST'])]
    public function save(Request $request): JsonResponse
    {
        $name = $request->request->get('name');
        $typePerson = $request->request->get('typePerson');
        $document = $request->request->get('document');
        $birthDate = $request->request->get('birthDate');
        $password = $request->request->get('password');

        try {
            $httpClient = HttpClient::create();
            $response = $httpClient->request('POST', 'http://127.0.0.1:8000/api/clients/save', [
                'json' => [
                    'name' => $name,
                    'typePerson' => $typePerson,
                    'document' => $document,
                    'birthDate' => $birthDate,
                    'password' => $password,
                ],
            ]);

            // Obtém a resposta da API remota
            $responseData = $response->toArray();

            // Verifica se a resposta foi bem-sucedida antes de redirecionar
            if ($response->getStatusCode() === 200) {
                return $this->json($responseData);
            } else {
                // Trate a situação quando a solicitação não foi bem-sucedida
                return $this->json(['error' => 'Something went wrong'], $response->getStatusCode());
            }
        } catch (ClientExceptionInterface $exception) {
            // Captura e trata exceções de cliente (por exemplo, erro 4xx)
            return $this->json(['error' => 'Client error: ' . $exception->getMessage()], $exception->getCode());
        } catch (\Exception $exception) {
            // Captura e trata outras exceções
            return $this->json(['error' => 'Internal server error: ' . $exception->getMessage()], 500);
        }
    }
}
