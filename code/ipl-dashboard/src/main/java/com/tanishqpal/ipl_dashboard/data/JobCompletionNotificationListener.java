package com.tanishqpal.ipl_dashboard.data;


import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import org.springframework.batch.core.BatchStatus;
import org.springframework.batch.core.job.JobExecution;
import org.springframework.batch.core.listener.JobExecutionListener;
import org.springframework.jdbc.core.DataClassRowMapper;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Component;

import com.tanishqpal.ipl_dashboard.model.Match;

@Component
public class JobCompletionNotificationListener implements JobExecutionListener {

  private static final Logger log = LoggerFactory.getLogger(JobCompletionNotificationListener.class);

  private final JdbcTemplate jdbcTemplate;

  public JobCompletionNotificationListener(JdbcTemplate jdbcTemplate) {
    this.jdbcTemplate = jdbcTemplate;
  }

@Override
public void afterJob(JobExecution jobExecution) {
    if (jobExecution.getStatus() == BatchStatus.COMPLETED) {
        log.info("!!! JOB FINISHED! Verifying match results...");

        jdbcTemplate.query(
                "SELECT team1, team2, result, match_winner FROM match",
                new DataClassRowMapper<>(Match.class)
        ).forEach(match -> log.info(
                "Team 1: {}, Team 2: {}, Winner: {}",
                match.getTeam1(),
                match.getTeam2(),
                match.getMatchWinner()
        ));
    }
}

}