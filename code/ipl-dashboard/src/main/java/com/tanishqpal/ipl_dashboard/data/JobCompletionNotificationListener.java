package com.tanishqpal.ipl_dashboard.data;

import java.util.HashMap;
import java.util.Map;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import org.springframework.batch.core.BatchStatus;
import org.springframework.batch.core.job.JobExecution;
import org.springframework.batch.core.listener.JobExecutionListener;
import org.springframework.stereotype.Component;

import com.tanishqpal.ipl_dashboard.model.Team;

import jakarta.persistence.EntityManager;
import jakarta.transaction.Transactional;

@Component
public class JobCompletionNotificationListener implements JobExecutionListener {

  private static final Logger log = LoggerFactory.getLogger(JobCompletionNotificationListener.class);

  private final EntityManager em;

  public JobCompletionNotificationListener(EntityManager em) {
    this.em= em;
  }

  @Override
  @Transactional
  public void afterJob(JobExecution jobExecution) {
    if (jobExecution.getStatus() == BatchStatus.COMPLETED) {
      log.info("!!! JOB FINISHED! Verifying match results...");

      // map storing team name and total matches played by that team 
      Map<String , Team> teamData = new HashMap<>();



      // POPULATING TEAM DATA 


      // TEAM NAME AND TOTAL NUMBER OF MATCHES

      // data of each team is gathered here , using hsql  one record -> [teamName,  totalNumberOfmatches]
      em.createQuery("select m.team1 , count(*) from Match m group by m.team1 " , Object[].class)
      .getResultList()
      .stream()
      .map(e -> new Team((String)e[0] ,(long) e[1]))
      .forEach(team ->  teamData.put(team.getTeamName() , team));

      // data from team 2
      em.createQuery("select m.team2 , count(*) from Match m group by m.team2",  Object[].class)
      .getResultList()
      .stream()
      .forEach(e -> {
        Team team = teamData.get((String) e[0]); // map already have most of team 2 but in worst case where a team has only played for team2 data will not be there 
        team.setTotalMatches(team.getTotalMatches() + (long)e[1]);
      });

      // TOTAL WINS BY EACH OF THE TEAM
      em.createQuery("select m.matchWinner , count(*) from Match m group by m.matchWinner" , Object[].class)
      .getResultList()
      .stream()
      .forEach(e -> {
        Team team = teamData.get((String)e[0]);
        if(team!=null)team.setTotalWins((long)e[1]);
      });


      teamData.values().forEach(team -> em.persist(team));
      
      teamData.values().forEach(team -> System.out.println(team));

    }
  }

}