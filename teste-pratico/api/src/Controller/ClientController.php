<?php

namespace App\Controller;

use DateTime;
use App\Entity\Client;
use App\Repository\ClientRepository;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;

class ClientController extends AbstractController
{
    #[Route('/clients', name: 'clients', methods: ['GET'])]
    public function index(ClientRepository $clientRepo): JsonResponse
    {
        $data = $clientRepo->findAll();

        return $this->json([
            'data' => $data
        ]);
    }

    #[Route('/clients/save', name: 'clients_save', methods: ['POST'])]
    public function save(Request $request, EntityManagerInterface $entityManager): JsonResponse
    {
        $data = $request->request->all();

        $client = new Client();
        $client->setName($data['name']);
        $client->setTypePerson($data['typePerson']);
        $client->setDocument($data['document']);
        $birthDate = DateTime::createFromFormat('Y-m-d', $data['birthDate']);
        $client->setBirthDate($birthDate);
        $client->setPassword($data['password']);
        $client->setStatus($data['status']);

        $entityManager->persist($client);
        $entityManager->flush();

        return $this->json([
            'message' => 'Client created successfully!',
        ], 201);
    }
}
