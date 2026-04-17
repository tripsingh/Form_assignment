package com.example.form.controller;

import com.example.form.entity.Response;
import com.example.form.repository.ResponseRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/responses")
@CrossOrigin(origins = "http://localhost:3000")
public class ResponseController {

    @Autowired
    private ResponseRepository repository;

    @PostMapping
    public Response saveResponse(@RequestBody Response response) {
        return repository.save(response);
    }

    @GetMapping
    public List<Response> getAllResponses() {
        return repository.findAll();
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteResponse(@PathVariable String id) {
        repository.deleteById(id);
        return ResponseEntity.ok("Deleted successfully");
    }
}