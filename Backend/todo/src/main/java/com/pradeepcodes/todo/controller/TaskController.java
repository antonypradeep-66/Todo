package com.pradeepcodes.todo.controller;

import com.pradeepcodes.todo.entity.Task;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.ArrayList;
import java.util.List;

@RestController
@RequestMapping("/todo/api")
@CrossOrigin(origins = "http://localhost:5173")
public class TaskController {
    private final List<Task> tasks = new ArrayList<>(List.of(
            new Task(1, "Build REST API", true),
            new Task(2, "Connect React", false)
    ));


    @GetMapping("/tasks")
    public List<Task> getTasks() {
        return tasks;
    }
}
