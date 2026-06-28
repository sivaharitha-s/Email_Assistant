package com.email.writer;

import lombok.AllArgsConstructor;
import org.jspecify.annotations.Nullable;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.RequestMapping;

@RestController
@RequestMapping("/api/email")
@AllArgsConstructor
public class EmailGeneratorController
{
    private final EmailGeneratorService emailGeneratorService;
    @PostMapping("/generate")
  public ResponseEntity<String> generateEmail(@RequestBody EmailRequest emailRequest)
    {
        String response= emailGeneratorService.generareEmailReply(emailRequest);
        return ResponseEntity.ok(response);
  }
}
