package com.klef.fsad.exam;

import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.cfg.Configuration;

import java.time.LocalDate;

public class ClientDemo {

    private static SessionFactory sessionFactory;

    public static void main(String[] args) {
        try {
            initSessionFactory();
            int persistId = insertProject();
            viewProjectById(persistId);
        } catch (Exception e) {
            e.printStackTrace();
        } finally {
            if (sessionFactory != null) {
                sessionFactory.close();
            }
        }
    }

    private static void initSessionFactory() {
        sessionFactory = new Configuration().configure("hibernate.cfg.xml").addAnnotatedClass(Project.class).buildSessionFactory();
    }

    private static int insertProject() {
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();

        LocalDate projectDate = LocalDate.parse("2026-05-02");

        Project project = new Project(
                "Website Redesign",
                "Redesign the company website to improve branding and UX.",
                projectDate,
                "IN_PROGRESS",
                "KLEF Solutions",
                12500.00
        );

        int generatedId = (int) session.save(project);
        tx.commit();
        session.close();

        System.out.println("Inserted Project with ID: " + generatedId);
        return generatedId;
    }

    private static void viewProjectById(int id) {
        Session session = sessionFactory.openSession();
        Project project = session.get(Project.class, id);
        session.close();

        if (project != null) {
            System.out.println("Retrieved Project: " + project);
        } else {
            System.out.println("No project found with ID " + id);
        }
    }
}
